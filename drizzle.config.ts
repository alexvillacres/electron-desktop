import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const databaseUrl = process.env.DATABASE_URL ?? 'file:./local.db';
const isLocalDatabase =
  databaseUrl === ':memory:' ||
  databaseUrl.startsWith('file:') ||
  databaseUrl.startsWith('./') ||
  databaseUrl.endsWith('.db');

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: isLocalDatabase ? 'sqlite' : 'turso',
  dbCredentials: isLocalDatabase
    ? {
        url: databaseUrl,
      }
    : {
        url: databaseUrl,
        authToken: process.env.DATABASE_AUTH_TOKEN,
      },
  verbose: true,
  strict: true,
});
