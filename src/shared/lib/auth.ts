import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';

import { env } from '@/server/env';

export const auth = betterAuth({
   trustedOrigins: ['http://localhost:7000'],
   database: mongodbAdapter(db), // will be fixed later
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
