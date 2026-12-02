import mongoose from 'mongoose';

let usingMongo = false;

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    usingMongo = false;
    console.log('[DB] MONGODB_URI not configured. Running with persistent local JSON store (demo-ready mode).');
    return false;
  }

  try {
    await mongoose.connect(uri);
    usingMongo = true;
    console.log('[DB] Connected to MongoDB successfully.');
    return true;
  } catch (error) {
    usingMongo = false;
    console.error('[DB] MongoDB connection failed, falling back to local JSON store:', error.message);
    return false;
  }
}

export function isMongoConnected() {
  return usingMongo && mongoose.connection.readyState === 1;
}

