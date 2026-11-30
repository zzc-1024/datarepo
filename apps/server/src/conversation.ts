import { implement } from '@orpc/server';
import { contract } from '@repo/api';
import { v4 as uuidv4 } from 'uuid';

import * as conversations from './database/conversationModel.js';
import { db } from './database/index.js';

const os = implement(contract);

export const listConversations = os.conversation.list.handler(async () =>
  conversations.listConversations(db),
);
export const findConversation = os.conversation.find.handler(async ({ input }) =>
  conversations.findConversation(db, input.id),
);
export const createConversation = os.conversation.create.handler(async ({ input }) =>
  conversations.createConversation(db, uuidv4(), input.title),
);
export const updateConversation = os.conversation.update.handler(async ({ input }) =>
  conversations.updateConversation(db, input),
);

export const conversationRouter = {
  list: listConversations,
  find: findConversation,
  create: createConversation,
  update: updateConversation,
};
