import { MongoClient, type MongoClientOptions } from "mongodb";

// Charles David Vivas - Set Up Initial DB Connection
declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const options: MongoClientOptions = {
  // Pool sizing — 50 max handles concurrent requests from all 4 services
  // without exhausting the server's connection limit
  maxPoolSize: 50,
  minPoolSize: 5,
  maxIdleTimeMS: 45_000,
  // How long a request can wait for a free pool slot before erroring
  waitQueueTimeoutMS: 10_000,
  // How long to wait for an initial connection to succeed
  connectTimeoutMS: 10_000,
  serverSelectionTimeoutMS: 5_000,
  socketTimeoutMS: 30_000,
  // Compress wire protocol traffic between app and MongoDB
  compressors: ["zlib"],
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    // During Docker build or environments without Mongo
    return Promise.resolve(null as unknown as MongoClient);
  }

  if (!globalThis._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    // Cache the client without opening a network connection. The MongoDB
    // driver connects automatically on the first database operation, so
    // importing DB-backed modules during `next build` stays offline.
    globalThis._mongoClientPromise = Promise.resolve(client);
  }

  return globalThis._mongoClientPromise;
}

export default getClientPromise;

// -------------------------------------------------
