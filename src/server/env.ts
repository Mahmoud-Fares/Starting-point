import { config } from 'dotenv';
import { expand } from 'dotenv-expand';
import { ZodError, z } from 'zod';

const stringBoolean = z.coerce
   .string()
   .transform((val) => {
      return val === 'true';
   })
   .default('false');

const envServer = z.object({
   NODE_ENV: z.string().default('development'),
   PORT: z.coerce.number().default(5000),

   DB_HOST: z.string(),
   DB_USER: z.string(),
   DB_PASSWORD: z.string(),
   DB_NAME: z.string(),
   DB_PORT: z.coerce.number(),
   DATABASE_URL: z.string(),
   DB_MIGRATING: stringBoolean,
   DB_SEEDING: stringBoolean,

   JWT_SECRET: z.string(),
   BETTER_AUTH_SECRET: z.string(),

   GOOGLE_CLIENT_ID: z.string(),
   GOOGLE_CLIENT_SECRET: z.string(),
});

export type envServer = z.infer<typeof envServer>;

expand(config());

try {
   envServer.parse(process.env);
} catch (error) {
   if (error instanceof ZodError) {
      let message = 'Missing required values in .env:\n';
      error.issues.forEach((issue) => {
         message += issue.path[0] + '\n';
      });
      const e = new Error(message);
      e.stack = '';
      throw e;
   } else {
      console.error(error);
   }
}

export const env = envServer.parse(process.env);
