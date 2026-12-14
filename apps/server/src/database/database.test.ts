import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { PGlite } from '@electric-sql/pglite';
import { createPgConfig } from '@electric-sql/pglite/node-postgres';
import { call } from '@orpc/server';
import {
  ChatItemSchema,
  ConversationSchema,
  CreateModelProviderSchema,
  ModelProviderSchema,
} from '@repo/api';
import type { Conversation } from '@repo/api';
import * as schema from '@repo/database';
import { eq, getTableColumns, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate as migratePg } from 'drizzle-orm/node-postgres/migrator';
import { drizzle as drizzlePglite } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { Pool } from 'pg';
import { afterAll, beforeAll, describe, expect, expectTypeOf, it, vi } from 'vitest';
import type { z } from 'zod';

import { createDatabase } from './connection.js';
import * as conversations from './conversationModel.js';
import * as providers from './modelProviderModel.js';

// 相对于当前测试文件定位迁移目录，避免依赖运行命令时所在的工作目录。
const migrationsFolder = fileURLToPath(new URL('../../drizzle', import.meta.url));

describe('数据库持久化', () => {
  let directory: string;
  let connection: ReturnType<typeof createPglite>;

  function createPglite() {
    const result = createDatabase({ DATABASE_PROVIDER: 'pglite', PGLITE_DATA_DIR: directory });
    if (result.provider !== 'pglite') throw new Error('预期使用 PGlite 数据库');
    return result;
  }

  beforeAll(async () => {
    // 此测试组共用一个临时磁盘数据库，重开连接时仍指向同一目录。
    directory = await mkdtemp(join(tmpdir(), 'unirepo-db-'));
    connection = createPglite();
    await migrate(connection.db, { migrationsFolder });
  });

  afterAll(async () => {
    await connection?.close();
    if (directory) await rm(directory, { recursive: true, force: true });
  });

  it('重新打开数据库后仍保留会话、消息和模型提供方', async () => {
    const date = '2024-01-02T03:04:05.000Z';
    const created = await conversations.createConversation(
      connection.db,
      'conversation-1',
      'title',
    );
    expect(created.messages).toEqual([]);
    await conversations.updateConversation(connection.db, {
      id: created.id,
      title: 'updated',
      messages: [{ role: 'user', content: 'hello', timestamp: date }],
    });
    await conversations.updateConversation(connection.db, {
      id: created.id,
      title: 'updated again',
    });
    await providers.createModelProvider(connection.db, {
      id: 'provider-1',
      name: 'custom',
      baseUrl: 'https://example.com',
      apiKey: 'secret',
      model: 'model',
    });

    // 关闭并重开同一个数据库，验证数据来自磁盘而非连接内存。
    await connection.close();
    connection = createPglite();

    const conversation = await conversations.findConversation(connection.db, created.id);
    expect(ConversationSchema.parse(conversation)).toMatchObject({
      title: 'updated again',
      messages: [{ role: 'user', content: 'hello', timestamp: date }],
    });
    expect(conversation?.createdAt).toBeInstanceOf(Date);
    expect(conversation?.updatedAt).toBeInstanceOf(Date);
    expect(await conversations.listConversations(connection.db)).toEqual([
      expect.objectContaining({ id: created.id, title: 'updated again' }),
    ]);
    expect(
      ModelProviderSchema.parse(await providers.findModelProvider(connection.db, 'provider-1')),
    ).toEqual({
      id: 'provider-1',
      name: 'custom',
      description: null,
      baseUrl: 'https://example.com',
      apiKey: 'secret',
      model: 'model',
    });
    expect(await providers.listModelProviders(connection.db)).toHaveLength(1);
    expect(await conversations.findConversation(connection.db, 'missing')).toBeUndefined();
    expect(
      await conversations.updateConversation(connection.db, { id: 'missing' }),
    ).toBeUndefined();
    expect(await providers.findModelProvider(connection.db, 'missing')).toBeUndefined();
  });

  it('重复初始化时不覆盖已有的默认模型配置', async () => {
    await providers.initializeDefaultModelProvider(connection.db, {
      OPENAI_BASE_URL: 'https://example.com',
      OPENAI_API_KEY: 'first-key',
      OPENAI_MODEL: 'first-model',
    });
    await providers.initializeDefaultModelProvider(connection.db, {
      OPENAI_API_KEY: 'new-key',
      OPENAI_MODEL: 'new-model',
    });
    expect(await providers.findModelProvider(connection.db, '1')).toMatchObject({
      baseUrl: 'https://example.com',
      apiKey: 'first-key',
      model: 'first-model',
    });
  });

  it('通过 oRPC 接口接收和返回与数据库兼容的数据', async () => {
    // 先替换数据库模块，再动态导入接口，确保接口绑定到临时数据库。
    vi.doMock('./index.js', () => ({ db: connection.db }));
    try {
      const { createModelProvider, findModelProvider } = await import('../modelProvider.js');
      const { createConversation, updateConversation, findConversation } =
        await import('../conversation.js');
      const { chatStreamImpl } = await import('../chat.js');
      const base = { name: 'provider', baseUrl: 'https://example.com', apiKey: 'key', model: 'm' };
      // 区分省略字段、显式传入 null 和传入字符串三种情况。
      for (const description of [undefined, null, 'description']) {
        const provider = await call(createModelProvider, {
          ...base,
          ...(description === undefined ? {} : { description }),
        });
        expect(provider.description).toBe(description ?? null);
        expect(await call(findModelProvider, { id: provider.id })).toEqual(provider);
      }

      const created = await call(createConversation, { title: 'RPC' });
      const messages = [
        { role: 'user' as const, content: 'hello', timestamp: '2024-01-02T03:04:05.000Z' },
      ];
      const updated = await call(updateConversation, { id: created.id, messages });
      expect(updated?.messages).toEqual(messages);
      expect((await call(findConversation, { id: created.id }))?.messages).toEqual(messages);
      expect(updated?.createdAt).toBeInstanceOf(Date);
      await expect(
        call(updateConversation, {
          id: created.id,
          messages: [{ ...messages[0]!, timestamp: 'invalid' }],
        }),
      ).rejects.toThrow();

      const provider = await call(createModelProvider, base);
      // 模拟 OpenAI 的 SSE 流响应，不访问真实模型服务。
      const fetchMock = vi.fn(
        async () =>
          new Response('data: {"choices":[{"delta":{"content":"reply"}}]}\n\ndata: [DONE]\n\n', {
            headers: { 'content-type': 'text/event-stream' },
          }),
      );
      vi.stubGlobal('fetch', fetchMock);
      const stream = await call(chatStreamImpl, {
        modelProviderId: provider.id,
        chatList: messages,
      });
      const events = [];
      for await (const event of stream) events.push(event);
      expect(events).toEqual([
        { type: 'text-delta', text: 'reply' },
        { type: 'finish', reason: 'stop' },
      ]);
      expect(fetchMock).toHaveBeenCalledOnce();
    } finally {
      // 即使断言失败，也恢复 fetch 和数据库模块的替身。
      vi.unstubAllGlobals();
      vi.doUnmock('./index.js');
    }
  });

  it('oRPC 输出校验拒绝数据库中已有的无效消息', async () => {
    await conversations.createConversation(connection.db, 'invalid-messages', 'invalid');
    // 使用原始 SQL 绕过 TypeScript 类型检查，模拟数据库中已有错误数据。
    await connection.db
      .update(schema.conversations)
      .set({ messages: sql`'[{"role":"user","content":"bad","timestamp":"invalid"}]'::jsonb` })
      .where(eq(schema.conversations.id, 'invalid-messages'));
    vi.doMock('./index.js', () => ({ db: connection.db }));
    try {
      const { findConversation } = await import('../conversation.js');
      await expect(call(findConversation, { id: 'invalid-messages' })).rejects.toThrow(
        'Output validation failed',
      );
    } finally {
      vi.doUnmock('./index.js');
    }
  });
});

it('重复执行迁移时不重复应用迁移或修改已有数据', async () => {
  const client = new PGlite();
  const db = drizzlePglite({ client });
  try {
    await migrate(db, { migrationsFolder });
    await providers.createModelProvider(db, {
      id: 'existing',
      name: 'existing',
      baseUrl: 'https://example.com',
      apiKey: 'key',
      model: 'model',
    });
    // 对比第二次迁移前后的历史记录，并确认已有业务数据仍在。
    const before = await client.query('SELECT * FROM drizzle.__drizzle_migrations ORDER BY id');

    await migrate(db, { migrationsFolder });

    const after = await client.query('SELECT * FROM drizzle.__drizzle_migrations ORDER BY id');
    expect(after.rows).toEqual(before.rows);
    expect(await providers.findModelProvider(db, 'existing')).toMatchObject({ name: 'existing' });
  } finally {
    await client.close();
  }
}, 15_000);

describe('数据库配置', () => {
  it('拒绝无效的数据库类型、缺失的 PostgreSQL 连接字符串和空目录', () => {
    expect(() => createDatabase({ DATABASE_PROVIDER: 'other' })).toThrow('DATABASE_PROVIDER');
    expect(() => createDatabase({ DATABASE_PROVIDER: 'pg' })).toThrow('DATABASE_URL');
    expect(() => createDatabase({ PGLITE_DATA_DIR: '' })).toThrow('PGLITE_DATA_DIR');
  });

  it.each(['', 'file://'])(
    '自动创建磁盘数据库的父目录（前缀 %s）',
    async (prefix) => {
      const root = await mkdtemp(join(tmpdir(), 'unirepo-db-parent-'));
      try {
        const directory = join(root, 'missing', 'nested', 'pglite');
        const connection = createDatabase({ PGLITE_DATA_DIR: `${prefix}${directory}` });
        if (connection.provider !== 'pglite') throw new Error('预期使用 PGlite 数据库');
        try {
          await connection.db.execute(sql`select 1`);
        } finally {
          await connection.close();
        }
      } finally {
        await rm(root, { recursive: true, force: true });
      }
    },
    15_000,
  );

  it('支持内存数据库地址', async () => {
    const connection = createDatabase({ PGLITE_DATA_DIR: 'memory://' });
    if (connection.provider !== 'pglite') throw new Error('预期使用 PGlite 数据库');
    try {
      await connection.db.execute(sql`select 1`);
    } finally {
      await connection.close();
    }
  }, 15_000);
});

it('数据库查询结果和创建输入的类型与接口契约兼容', () => {
  // expectTypeOf 的类型比较需要运行 TypeScript 类型检查才能发现错误。
  expectTypeOf<typeof schema.conversations.$inferSelect>().toEqualTypeOf<Conversation>();
  expectTypeOf<typeof schema.modelProviders.$inferSelect>().toEqualTypeOf<
    z.infer<typeof ModelProviderSchema>
  >();
  expectTypeOf<z.infer<typeof CreateModelProviderSchema> & { id: string }>().toExtend<
    typeof schema.modelProviders.$inferInsert
  >();
});

it('API 模型包含数据库的全部列，并校验 JSON 消息', () => {
  expect(Object.keys(ModelProviderSchema.shape).sort()).toEqual(
    Object.keys(getTableColumns(schema.modelProviders)).sort(),
  );
  expect(Object.keys(ConversationSchema.shape).sort()).toEqual(
    Object.keys(getTableColumns(schema.conversations)).sort(),
  );
  const valid = {
    id: '1',
    title: 'test',
    createdAt: new Date(),
    updatedAt: new Date(),
    messages: [{ role: 'user', content: 'hello', timestamp: '2024-01-02T03:04:05.000Z' }],
  };
  expect(ConversationSchema.safeParse(valid).success).toBe(true);
  expect(
    ConversationSchema.safeParse({
      ...valid,
      messages: [{ ...valid.messages[0], role: 'invalid' }],
    }).success,
  ).toBe(false);
  expect(
    ModelProviderSchema.safeParse({
      id: '1',
      name: 'test',
      description: null,
      baseUrl: 'https://example.com',
      apiKey: 'key',
      model: 'model',
    }).success,
  ).toBe(true);
});

it('消息时间必须是带时区的 ISO 字符串', () => {
  const message = { role: 'user', content: 'hello', timestamp: '2024-01-02T03:04:05+08:00' };
  expect(ChatItemSchema.parse(message)).toEqual(message);
  expect(ChatItemSchema.safeParse({ ...message, timestamp: 'not a date' }).success).toBe(false);
  expect(ChatItemSchema.safeParse({ ...message, timestamp: new Date() }).success).toBe(false);
});

it('升级 0.x 迁移历史时不重复执行已有 SQL', async () => {
  const migration = await readFile(
    join(migrationsFolder, '20261125023921_rainy_killraven', 'migration.sql'),
    'utf8',
  );
  // 旧版迁移历史通过 SQL 内容的哈希和时间戳记录已执行的迁移。
  const hash = createHash('sha256').update(migration).digest('hex');
  const client = new PGlite();
  try {
    // 模拟旧版数据库：先建表，再写入旧格式的迁移历史和业务数据。
    await client.exec(migration);
    await client.exec(`
      CREATE SCHEMA drizzle;
      CREATE TABLE drizzle.__drizzle_migrations (
        id serial PRIMARY KEY, hash text NOT NULL, created_at bigint
      );
      INSERT INTO model_providers (id, name, base_url, api_key, model)
      VALUES ('existing', 'existing', 'https://example.com', 'key', 'model');
    `);
    await client.query(
      'INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ($1, $2)',
      [hash, 1795574361332],
    );
    const db = drizzlePglite({ client });
    await migrate(db, { migrationsFolder });
    // 再执行一次，确认升级后的迁移历史也可以重复使用。
    await migrate(db, { migrationsFolder });
    expect(await providers.findModelProvider(db, 'existing')).toMatchObject({ name: 'existing' });
    const history = await client.query<{ name: string; applied_at: Date | null }>(
      'SELECT name, applied_at FROM drizzle.__drizzle_migrations',
    );
    expect(history.rows).toEqual([{ name: '20261125023921_rainy_killraven', applied_at: null }]);
  } finally {
    await client.close();
  }
}, 15_000);

it('通过 PostgreSQL 驱动在 PGlite 上执行迁移和查询', async () => {
  const engine = new PGlite();
  const config = createPgConfig(engine);
  const parse = config.connection.parse.bind(config.connection);
  // 兼容 PGlite 协议适配器：它需要 OID 数组，而 Drizzle 传入的是 pg 类型解析器。
  config.connection.parse = (query) =>
    parse({ ...query, types: Array.isArray(query.types) ? query.types : undefined });
  const pool = new Pool(config);
  const db = drizzle({ client: pool });
  try {
    // 这里使用 PGlite 模拟数据库，并非连接真实 PostgreSQL 服务。
    await migratePg(db, { migrationsFolder });
    const message = {
      role: 'assistant' as const,
      content: 'hello',
      timestamp: new Date().toISOString(),
    };
    await conversations.createConversation(db, 'pg-conversation', 'pg');
    await conversations.updateConversation(db, { id: 'pg-conversation', messages: [message] });
    await providers.createModelProvider(db, {
      id: 'pg-provider',
      name: 'pg',
      baseUrl: 'https://example.com',
      apiKey: 'key',
      model: 'model',
    });
    expect(
      ConversationSchema.parse(await conversations.findConversation(db, 'pg-conversation')),
    ).toMatchObject({
      messages: [message],
    });
    expect(
      ModelProviderSchema.parse(await providers.findModelProvider(db, 'pg-provider')),
    ).toMatchObject({
      name: 'pg',
      description: null,
    });
  } finally {
    await pool.end();
    await engine.close();
  }
}, 15_000);
