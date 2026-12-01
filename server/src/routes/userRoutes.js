import express from "express";

import { getAllUsers } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Get all customers (Admin only)
router.get("/", protect, admin, getAllUsers);

export default router;
