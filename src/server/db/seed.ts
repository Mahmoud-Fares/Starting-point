import { Table, getTableName, sql } from 'drizzle-orm';

import db, { DB, connection } from '@/server/db';
import * as schema from '@/server/db/schema';
import { env } from '@/server/env';

// import * as seeds from './seeds';

if (!env.DB_SEEDING) {
   throw new Error('You must set DB_SEEDING to "true" when running seeds');
}

async function resetTable(db: DB, table: Table) {
   return db.execute(
      sql.raw(`TRUNCATE TABLE ${getTableName(table)} RESTART IDENTITY CASCADE`)
   );
}

for (const table of [schema.user]) {
   // await db.delete(table); // clear tables without truncating / resetting ids
   await resetTable(db, table);
}

// await seeds.user(db);

await connection.end();
