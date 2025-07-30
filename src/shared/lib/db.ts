import { MongoClient } from 'mongodb';
import mongoose from 'mongoose';

import { env } from '@/shared/env';

const options = {
   maxPoolSize: 10,
   minPoolSize: 5,
   maxIdleTimeMS: 30000,
   serverSelectionTimeoutMS: 5000,
   heartbeatFrequencyMS: 10000,
};

const client = new MongoClient(env.MONGODB_URI);
export const db = client.db();

export const connectDB = async (): Promise<void> => {
   mongoose.connect(env.MONGODB_URI, options);
};

// Connection event handlers
mongoose.connection.on('connected', () => {
   console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
   console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
   console.log('Mongoose disconnected from MongoDB');
});

// Graceful shutdown
process.on('SIGINT', async () => {
   await mongoose.connection.close();
   console.log('MongoDB connection closed through app termination');
   process.exit(0);
});
