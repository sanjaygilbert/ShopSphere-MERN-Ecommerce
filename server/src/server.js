import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

dotenv.config({
  path: new URL("../.env", import.meta.url)
});

const app = express();

// Middleware

const allowedOrigins = [
  "http://localhost:5173",
  "https://shopsphere-frontend-eight.vercel.app",
  "https://shopsphere-frontend-mojl9je8i-sanjay-7ba3.vercel.app"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));


app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("ShopSphere API Running Successfully!");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// product routes
app.use("/api/products", productRoutes);

// order router
app.use("/api/orders", orderRoutes);

// users router
app.use("/api/users", userRoutes);

// review router
app.use("/api/reviews", reviewRoutes);

// Start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`ShopSphere Server Running on Port ${PORT}`);
    });

  } catch (error) {
    console.error("Server Startup Error:", error.message);
    process.exit(1);
  }
};

startServer();
