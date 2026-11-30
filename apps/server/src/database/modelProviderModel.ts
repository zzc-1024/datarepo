import { modelProviders } from '@repo/database';
import { eq } from 'drizzle-orm';

import type { Database } from './connection.js';

export async function initializeDefaultModelProvider(db: Database, env: NodeJS.ProcessEnv) {
  await db
    .insert(modelProviders)
    .values({
      id: '1',
      name: 'Earth',
      description: 'Our home planet',
      baseUrl: env.OPENAI_BASE_URL ?? 'https://api.deepseek.com',
      apiKey: env.OPENAI_API_KEY ?? '',
      model: env.OPENAI_MODEL ?? 'deepseek-flash',
    })
    .onConflictDoNothing();
}

export async function listModelProviders(db: Database) {
  return db.select().from(modelProviders);
}

export async function findModelProvider(db: Database, id: string) {
  const [row] = await db.select().from(modelProviders).where(eq(modelProviders.id, id));
  return row;
}

export async function createModelProvider(
  db: Database,
  provider: typeof modelProviders.$inferInsert,
) {
  const [row] = await db.insert(modelProviders).values(provider).returning();
  if (!row) throw new Error('Failed to create model provider.');
  return row;
}
