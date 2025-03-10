import { createExpressMiddleware } from '@trpc/server/adapters/express';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import { appRouter } from './routers';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'Mongodb invalid url';

app.use(
   cors({
      origin: 'http://localhost:7000',
      credentials: true,
   })
);

app.use(express.json());

// // Connect to MongoDB
// mongoose
//    .connect(MONGODB_URI)
//    .then(() => console.log('Connected to MongoDB'))
//    .catch((err) => console.error('MongoDB connection error:', err));

app.use(
   '/trpc',
   createExpressMiddleware({
      router: appRouter,
   })
);

app.listen(PORT, () => {
   console.log(`Server listening on port ${PORT}`);
});
