import { reset, seed } from 'drizzle-seed';

import db from '@/server/db';
import * as schema from '@/server/db/schema';

await reset(db, schema);
await seed(db, schema);
