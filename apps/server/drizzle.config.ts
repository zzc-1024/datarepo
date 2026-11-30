import { fileURLToPath } from 'node:url';

import { defineConfig } from 'drizzle-kit';

// Drizzle Kit treats schema as a glob pattern, which requires forward slashes on Windows.
const schemaPath = fileURLToPath(import.meta.resolve('@repo/database')).replaceAll('\\', '/');

export default defineConfig({
  schema: schemaPath,
  out: './drizzle',
  dialect: 'postgresql',
});
