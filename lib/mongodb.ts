import { MongoClient } from "mongodb";

// Reuse one Mongo client across hot reloads (dev) and serverless calls (Vercel)
const globalForMongo = globalThis as unknown as { _mongoClient?: MongoClient };

export const client =
  globalForMongo._mongoClient ?? new MongoClient(process.env.MONGODB_URI as string);

globalForMongo._mongoClient = client;

export const db = client.db("caterFlow");