import { MongoClient, Db } from "mongodb";

const MONGO_USER = process.env.MONGO_ROOT_USERNAME || "root";
const MONGO_PASS = process.env.MONGO_ROOT_PASSWORD || "example";
const MONGO_PORT = process.env.MONGO_PORT || "27017";
const MONGO_HOST = process.env.MONGO_HOST || "localhost";
const DB_NAME = process.env.MONGO_DB_NAME || "accountsdb";

const MONGO_URI = `mongodb://${MONGO_USER}:${MONGO_PASS}@${MONGO_HOST}:${MONGO_PORT}`;

let client: MongoClient;
let db: Db;

export async function getDb(): Promise<Db> {
  if (db) return db;

  if (!client) {
    client = new MongoClient(MONGO_URI);
    await client.connect();
  }

  db = client.db(DB_NAME);
  return db;
}