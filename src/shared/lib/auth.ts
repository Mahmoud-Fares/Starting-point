import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';

import { env } from '@/server/env';

import { db } from '@/shared/lib/db';

export const auth = betterAuth({
   trustedOrigins: ['http://localhost:7000'],
   database: mongodbAdapter(db),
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
