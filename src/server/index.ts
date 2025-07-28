import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { toNodeHandler } from 'better-auth/node';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import { appRouter } from '@/server/routers';

import { env } from '@/shared/env';
import { auth } from '@/shared/lib/auth';
import { connectDB } from '@/shared/lib/db';

dotenv.config();

const app = express();
const PORT = env.PORT;

app.use(
   cors({
      origin: 'http://localhost:7000',
      credentials: true,
   })
);

app.all('/api/auth/{*any}', toNodeHandler(auth));
app.use(express.json());

connectDB();

app.use(
   '/trpc',
   createExpressMiddleware({
      router: appRouter,
   })
);

app.listen(PORT, () => {
   console.log(`Server listening on port ${PORT}`);
});
