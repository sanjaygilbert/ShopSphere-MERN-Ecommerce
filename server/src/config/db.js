import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log(
      "MONGO_URI available:",
      Boolean(process.env.MONGO_URI)
    );

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    const conn = await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log(
      `MongoDB Connected: ${conn.connection.host}`
    );

  } catch (error) {
    console.error("MongoDB Error:", error.message);
    throw error;
  }
};

export default connectDB;
