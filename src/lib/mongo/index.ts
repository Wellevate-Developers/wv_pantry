// Charles David Vivas - Set Up Initial ENV and MongodDB Connection String

import { MongoClient, type MongoClientOptions } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const options: MongoClientOptions = {
  maxPoolSize: 50,
  minPoolSize: 5,
  maxIdleTimeMS: 45_000,
  waitQueueTimeoutMS: 10_000,
  connectTimeoutMS: 10_000,
  serverSelectionTimeoutMS: 5_000,
  socketTimeoutMS: 30_000,
  compressors: ["zlib"],
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    return Promise.resolve(null as unknown as MongoClient);
  }

  if (!globalThis._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    globalThis._mongoClientPromise = Promise.resolve(client);
  }

  return globalThis._mongoClientPromise;
}

export default getClientPromise;

// --------------------------------------------
