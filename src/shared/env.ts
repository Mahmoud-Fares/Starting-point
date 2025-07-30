import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

export const envServer = z.object({
   MONGODB_URI: z.string(),
   PORT: z.string(),
   JWT_SECRET: z.string(),
   BETTER_AUTH_SECRET: z.string(),
});

export const env = envServer.parse(process.env);
