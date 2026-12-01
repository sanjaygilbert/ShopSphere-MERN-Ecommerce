import "dotenv/config";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Product from "./models/Product.js";
const products = [
  {
    name: "Studio Wireless Headphones",
    description: "Immersive sound, soft memory-foam cushions and up to 40 hours of battery life. Built for focused work and everyday listening.",
    price: 4999,
    compareAtPrice: 6499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-150 headphones?auto=format&fit=crop&w=900&q=80",
    stock: 24,
    featured: true,
  },
  {
    name: "Minimal Everyday Backpack",
    description: "A clean, durable everyday backpack with padded laptop storage, water-resistant fabric and thoughtful organization.",
    price: 2199,
    compareAtPrice: 2799,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    stock: 18,
    featured: true,
  },
  {
    name: "Ceramic Table Lamp",
    description: "A warm ambient lamp with a sculptural ceramic base and linen shade. A considered addition to your reading corner.",
    price: 1899,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    stock: 12,
    featured: true,
  },
  {
    name: "Classic Analog Watch",
    description: "A timeless everyday watch with a brushed steel case, minimal dial and comfortable strap.",
    price: 3599,
    compareAtPrice: 4299,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    stock: 15,
    featured: true,
  },
  {
    name: "Smart Desk Speaker",
    description: "Compact desktop speaker with balanced stereo sound and a minimal design for your workspace.",
    price: 2999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
    stock: 20,
  },
  {
    name: "Everyday Running Shoes",
    description: "Lightweight cushioning and breathable comfort for daily walks, training and weekend adventures.",
    price: 2799,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    stock: 30,
  },
  {
    name: "Modern Lounge Chair",
    description: "A comfortable accent chair with a contemporary silhouette and a warm, natural finish.",
    price: 8999,
    category: "Home",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
    stock: 7,
  },
  {
    name: "Polarized Everyday Sunglasses",
    description: "Lightweight frames with polarized lenses and a versatile silhouette for daily wear.",
    price: 1499,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
    stock: 35,
  },
];
await connectDB();
const email = (process.env.ADMIN_EMAIL || "admin@shopsphere.dev").toLowerCase();
const password = process.env.ADMIN_PASSWORD || "Admin@12345";
let admin = await User.findOne({ email });
if (!admin) {
  admin = await User.create({
    name: "ShopSphere Admin",
    email,
    password: await bcrypt.hash(password, 12),
    role: "admin",
  });
  console.log("Demo admin created:", email);
} else console.log("Admin already exists:", email);
for (const p of products) {
  if (p.image.includes("photo-150 headphones"))
    p.image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80";
  await Product.updateOne(
    { name: p.name },
    { $setOnInsert: p },
    { upsert: true },
  );
}
console.log("Seed complete");
process.exit(0);
