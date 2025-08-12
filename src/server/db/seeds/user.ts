import { DB } from '@/server/db';
import * as schema from '@/server/db/schema';

import users from './data/users.json';

export default async function seed(db: DB) {
   await Promise.all(
      users.map(async (user) => {
         const [insertedUser] = await db
            .insert(schema.user)
            .values({ ...user })
            .returning();

         console.log('Inserted user', insertedUser);
      })
   );
}
