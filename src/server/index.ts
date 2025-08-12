import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { toNodeHandler } from 'better-auth/node';
import cors from 'cors';
import express from 'express';

import { env } from '@/server/env';
import { appRouter } from '@/server/routers';

import { auth } from '@/shared/lib/auth';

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

app.use(
   '/trpc',
   createExpressMiddleware({
      router: appRouter,
   })
);

app.listen(PORT, () => {
   console.log(`Server running on http://localhost:${PORT} 🚀`);
});
