import { createSelectSchema } from 'drizzle-orm/zod';

import { ChatListSchema } from './messages.js';
import { conversations, modelProviders } from './schema.js';

export const ConversationSchema = createSelectSchema(conversations, {
  messages: ChatListSchema,
});
export const ConversationSummarySchema = ConversationSchema.omit({ messages: true });
export const ModelProviderSchema = createSelectSchema(modelProviders);
