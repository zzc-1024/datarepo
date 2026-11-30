import { oc } from '@orpc/contract';
import { ModelProviderSchema } from '@repo/database';
import { z } from 'zod';

export { ModelProviderSchema } from '@repo/database';

export const listModelProvidersContract = oc.output(z.array(ModelProviderSchema));

export const findModelProviderContract = oc
  .input(ModelProviderSchema.pick({ id: true }))
  .output(ModelProviderSchema.optional());

export const CreateModelProviderSchema = ModelProviderSchema.omit({ id: true }).extend({
  description: ModelProviderSchema.shape.description.optional(),
});

export const createModelProviderContract = oc
  .input(CreateModelProviderSchema)
  .output(ModelProviderSchema);

export const modelProvider = {
  list: listModelProvidersContract,
  find: findModelProviderContract,
  create: createModelProviderContract,
};
