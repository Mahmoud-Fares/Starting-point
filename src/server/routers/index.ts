import { z } from 'zod';

import db from '@/server/db';
import { user } from '@/server/db/schema';
import { publicProcedure, router } from '@/server/trpc';

export const appRouter = router({
   greeting: publicProcedure.input(z.string().optional()).query(({ input }) => {
      return {
         greeting: `Hello ${input ?? 'world'}!`,
      };
   }),

   getUsers: publicProcedure.query(async () => {
      return db.select().from(user);
   }),
});

export type AppRouter = typeof appRouter;
