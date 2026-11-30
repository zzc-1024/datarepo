import { jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';
import type { z } from 'zod';

import type { ChatListSchema } from './messages.js';

export const conversations = pgTable('conversations', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
  messages: jsonb('messages').$type<z.infer<typeof ChatListSchema>>().notNull(),
});

export const modelProviders = pgTable('model_providers', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  baseUrl: text('base_url').notNull(),
  apiKey: text('api_key').notNull(),
  model: text('model').notNull(),
});
