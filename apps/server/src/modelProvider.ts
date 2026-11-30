import { implement } from '@orpc/server';
import { contract } from '@repo/api';
import { v4 as uuidv4 } from 'uuid';

import { db } from './database/index.js';
import * as providers from './database/modelProviderModel.js';

const os = implement(contract);

export const listModelProviders = os.modelProvider.list.handler(async () =>
  providers.listModelProviders(db),
);
export const findModelProvider = os.modelProvider.find.handler(async ({ input }) =>
  providers.findModelProvider(db, input.id),
);
export const createModelProvider = os.modelProvider.create.handler(async ({ input }) =>
  providers.createModelProvider(db, { id: uuidv4(), ...input }),
);

export const modelProviderRouter = {
  list: listModelProviders,
  find: findModelProvider,
  create: createModelProvider,
};
