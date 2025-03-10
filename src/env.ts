import { z } from 'zod';

const envClient = z.object({
   VITE_CALLBACK_URL: z.string(),
   VITE_ERROR_CALLBACK_URL: z.string(),
   VITE_NEW_USER_CALLBACK_URL: z.string(),
});

export const env = envClient.parse(import.meta.env);
