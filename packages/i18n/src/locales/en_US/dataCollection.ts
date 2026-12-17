import type { TranslationShape } from '../../types';
import type { DataCollectionMessages } from '../zh_CN/dataCollection';

export const data_collection = {
  description: 'Placeholder page for the data collection app. Collection workflows are left for collaborators.',
  create_task: 'New Collection Task',
  tasks: 'Collection Tasks',
  task_placeholder: 'TODO: Register the task list and task creation entry.',
  records: 'Collection Records',
  record_placeholder: 'TODO: Register result queries and execution status.',
  sources: 'Data Sources',
  source_placeholder: 'TODO: Register source configuration and connection testing.',
} satisfies TranslationShape<DataCollectionMessages>;
