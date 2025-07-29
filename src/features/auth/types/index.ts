import { z } from 'zod';

import { loginSchema, registerSchema } from '@/features/auth/schema';

export type LoginPayload = z.infer<typeof loginSchema>;
export type RegisterPayload = z.infer<typeof registerSchema>;
