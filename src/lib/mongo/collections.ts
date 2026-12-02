// Charles David Vivas - Set Up Initial DB Collection Configuration

import { type Db, type Collection } from "mongodb";
import clientPromise from ".";

export async function getDatabase(): Promise<Db> {
  const client = await clientPromise();
  return client.db("wv-pantry");
}

export async function getCategoryCollection(): Promise<Collection> {
  const db = await getDatabase();
  return db.collection("category");
}

export async function getItemCollection(): Promise<Collection> {
  const db = await getDatabase();
  return db.collection("item");
}

// ------------------------------------------------
