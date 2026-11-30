import { z } from 'zod';

export const ChatItemSchema = z.object({
  role: z.enum(['system', 'user', 'assistant']),
  name: z.string().optional(),
  content: z.string(),
  timestamp: z.iso.datetime({ offset: true }),
});

export const ChatListSchema = z.array(ChatItemSchema);
