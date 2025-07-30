import { createExpressMiddleware } from '@trpc/server/adapters/express';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import { appRouter } from '@/server/routers';

import { env } from '@/shared/env';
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
