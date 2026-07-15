const mongoose = require('mongoose');

let mongoServer;

const connectDB = async () => {
  try {
    console.log(`Connecting to MongoDB at: ${process.env.MONGO_URI}`);
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 4000, // Quick timeout to fallback if server not running
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`Local MongoDB connection failed: ${error.message}`);
    console.log('Spinning up an in-memory MongoDB Server (real MongoDB instance)...');

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      
      // Configure MongoMemoryServer to use standard options
      mongoServer = await MongoMemoryServer.create({
        instance: {
          dbName: 'shopez'
        }
      });
      const mongoUri = mongoServer.getUri();
      
      console.log(`In-memory MongoDB started. URI: ${mongoUri}`);
      
      // Update the environment variable so the seed script or other parts can use it if they check it
      process.env.MONGO_URI = mongoUri;

      const conn = await mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(`MongoDB Connected (In-Memory): ${conn.connection.host}`);
    } catch (memError) {
      console.error(`Failed to start in-memory MongoDB: ${memError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;

