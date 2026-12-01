import express from "express";
import { createOrder, getMyOrders, getOrderById, updateOrderStatus, getAllOrders, getDashboardStats } from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// User routes
router.post("/", protect, createOrder);
router.get("/my-orders", protect, getMyOrders);
router.get("/:id", protect, getOrderById);

// Admin routes
router.get("/admin/all", protect, admin, getAllOrders);
router.get("/admin/stats", protect, admin, getDashboardStats);
router.put("/:id/status", protect, admin, updateOrderStatus);

export default router;
