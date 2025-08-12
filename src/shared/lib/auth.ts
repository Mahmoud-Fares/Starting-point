import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';

import db from '@/server/db';
import { env } from '@/server/env';

export const auth = betterAuth({
   trustedOrigins: ['http://localhost:7000'],
   database: drizzleAdapter(db, {
      provider: 'pg',
   }),
   emailAndPassword: {
      enabled: true,
   },
   socialProviders: {
      google: {
         enabled: true,
         clientId: env.GOOGLE_CLIENT_ID,
         clientSecret: env.GOOGLE_CLIENT_SECRET,
      },
   },
});
