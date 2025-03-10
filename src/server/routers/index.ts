import { z } from 'zod';

import { publicProcedure, router } from '../trpc';

export const appRouter = router({
   greeting: publicProcedure.input(z.string().optional()).query(({ input }) => {
      return {
         greeting: `Hello ${input ?? 'world'}!`,
      };
   }),
});

export type AppRouter = typeof appRouter;
