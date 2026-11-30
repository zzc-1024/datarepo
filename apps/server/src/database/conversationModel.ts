import type { Conversation } from '@repo/api';
import { conversations } from '@repo/database';
import { desc, eq } from 'drizzle-orm';

import type { Database } from './connection.js';

export async function listConversations(db: Database) {
  return db
    .select({
      id: conversations.id,
      title: conversations.title,
      createdAt: conversations.createdAt,
      updatedAt: conversations.updatedAt,
    })
    .from(conversations)
    .orderBy(desc(conversations.updatedAt));
}

export async function findConversation(db: Database, id: string) {
  const [row] = await db.select().from(conversations).where(eq(conversations.id, id));
  return row;
}

export async function createConversation(db: Database, id: string, title: string) {
  const timestamp = new Date();
  const [row] = await db
    .insert(conversations)
    .values({
      id,
      title,
      createdAt: timestamp,
      updatedAt: timestamp,
      messages: [],
    })
    .returning();
  if (!row) throw new Error('Failed to create conversation.');
  return row;
}

export async function updateConversation(
  db: Database,
  input: {
    id: string;
    title?: string | undefined;
    messages?: Conversation['messages'] | undefined;
  },
) {
  const [row] = await db
    .update(conversations)
    .set({
      ...(input.title !== undefined && { title: input.title }),
      ...(input.messages !== undefined && { messages: input.messages }),
      updatedAt: new Date(),
    })
    .where(eq(conversations.id, input.id))
    .returning();
  return row;
}
