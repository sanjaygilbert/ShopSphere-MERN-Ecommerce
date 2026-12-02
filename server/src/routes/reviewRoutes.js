import express from "express";
import {addReview, getProductReviews, updateReview, deleteReview,} from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all reviews
router.get("/:productId", getProductReviews);

// Add review
router.post("/:productId", protect, addReview);

// Update review
router.put("/:productId", protect, updateReview);

// Delete review
router.delete("/:productId", protect, deleteReview);

export default router;



