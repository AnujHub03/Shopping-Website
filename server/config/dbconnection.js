import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config();

async function connectDB() {
  try {
    await mongoose.connect(process.env.mongo);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

export default connectDB;