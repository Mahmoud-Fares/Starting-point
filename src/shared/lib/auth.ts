import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';

import { db } from '@/shared/lib/db';

export const auth = betterAuth({
   trustedOrigins: ['http://localhost:7000'],
   database: mongodbAdapter(db),
   emailAndPassword: {
      enabled: true,
   },
});
