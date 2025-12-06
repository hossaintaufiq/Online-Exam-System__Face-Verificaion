const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI || `mongodb+srv://mazenulkhan_db_user:a7D9KjEVEB6JUlK7@cluster0.k4lyftt.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let database = null;

async function connectDB() {
  try {
    if (!database) {
      await client.connect();
      database = client.db("OnlineExam");
      console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    return database;
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}

function getDB() {
  if (!database) {
    throw new Error("Database not connected. Call connectDB() first.");
  }
  return database;
}

module.exports = { connectDB, getDB, client };

