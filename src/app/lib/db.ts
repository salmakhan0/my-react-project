import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is not defined");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  connectionPromise ??= mongoose.connect(mongoUri);

  try {
    await connectionPromise;
    connectionPromise = null;
  } catch (error) {
    connectionPromise = null;
    console.error("MongoDB connection error:", error);
    throw error;
  }
};

export default connectDB;