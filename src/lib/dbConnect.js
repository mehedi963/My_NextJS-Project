import { MongoClient, ServerApiVersion } from "mongodb"

let client = null;

export default async function dbConnect(collectionName) {
  try {
    const uri = process.env.MONGODB_URI;
    
    if (!uri) {
      throw new Error('MONGODB_URI environment variable is not set');
    }

    if (!client) {
      // Create a MongoClient with a MongoClientOptions object to set the Stable API version
      client = new MongoClient(uri, {
        serverApi: {
          version: ServerApiVersion.v1,
          strict: true,
          deprecationErrors: true,
        }
      });
    }

    // Connect to the database if not already connected
    if (!client.topology || !client.topology.isConnected()) {
      await client.connect();
    }

    const dbName = process.env.DB_NAME;
    if (!dbName) {
      throw new Error('DB_NAME environment variable is not set');
    }

    return client.db(dbName).collection(collectionName);
  } catch (error) {
    console.error('Database connection error:', error);
    throw error;
  }
}
