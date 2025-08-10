// backend/src/db.js
import { MongoClient, ServerApiVersion } from 'mongodb';
import 'dotenv/config';

const uri = process.env.MONGO_URI;
const dbName = process.env.MONGO_DB;

let client;
let db;

export default async function connectDB() {
  if (db) return db;
  client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });

  try {
    await client.connect();
    console.log('✅ Conectado a MongoDB');
    db = client.db(dbName);
    return db;
  } catch (err) {
    console.error('❌ Error al conectar a MongoDB:', err);
    process.exit(1);
  }
}
