import { createDatabase } from './connection.js';
import { initializeDefaultModelProvider } from './modelProviderModel.js';

export const connection = createDatabase();
export const db = connection.db;

export async function initializeDatabase() {
  await initializeDefaultModelProvider(db, process.env);
}
