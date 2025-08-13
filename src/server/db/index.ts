import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

import * as schema from '@/server/db/schema';
import { env } from '@/server/env';

export const connection = postgres(env.DATABASE_URL, {
   max: env.DB_MIGRATING || env.DB_SEEDING ? 1 : undefined,
   onnotice: env.DB_SEEDING ? () => {} : undefined,
});

export const db = drizzle(connection, {
   schema,
   logger: true,
   casing: 'snake_case',
});

export type DB = typeof db;

export default db;
