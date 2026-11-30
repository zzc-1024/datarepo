import { oc } from '@orpc/contract';
import { ConversationSchema, ConversationSummarySchema } from '@repo/database';
import { z } from 'zod';

export { ConversationSchema, ConversationSummarySchema } from '@repo/database';

export type ConversationSummary = z.infer<typeof ConversationSummarySchema>;
export type Conversation = z.infer<typeof ConversationSchema>;

export const listConversationsContract = oc.output(z.array(ConversationSummarySchema));

export const findConversationContract = oc
  .input(ConversationSchema.pick({ id: true }))
  .output(ConversationSchema.optional());

export const createConversationContract = oc
  .input(z.object({ title: ConversationSchema.shape.title.default('') }))
  .output(ConversationSchema);

export const updateConversationContract = oc
  .input(
    ConversationSchema.pick({ id: true, title: true, messages: true }).partial({
      title: true,
      messages: true,
    }),
  )
  .output(ConversationSchema.optional());

export const conversation = {
  list: listConversationsContract,
  find: findConversationContract,
  create: createConversationContract,
  update: updateConversationContract,
};
