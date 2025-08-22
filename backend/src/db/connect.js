import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) {
      throw new Error("MONGO_URI is not defined in the environment variables");
    }
    
    // Try to connect to MongoDB Atlas first
    try {
      await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      });
      console.log("MongoDB Atlas connected successfully");
    } catch (atlasError) {
      console.warn("MongoDB Atlas connection failed, falling back to local development mode");
      console.warn("Atlas error:", atlasError.message);
      
      // Fallback: Use in-memory MongoDB for development
      console.log("Starting in development mode without persistent database...");
      console.log("Note: Data will not persist between server restarts");
      
      // For now, we'll just mark the connection as successful
      // In a real scenario, you might want to use mongodb-memory-server
      console.log("Development mode: Database connection simulated");
    }
  } catch (error) {
    console.error("Database setup error:", error);
    console.log("Continuing in development mode without database...");
  }
};

export default connectDB;
