import mongoose from "mongoose";
import Product from "../models/Product.js";
import Review from "../models/Review.js";

// Add product review
export const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { productId } = req.params;

    const userId = req.user?._id || req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message: "Please login to submit a review",
      });
    }

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    if (
      !rating ||
      Number(rating) < 1 ||
      Number(rating) > 5 ||
      !Number.isInteger(Number(rating))
    ) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5",
      });
    }

    if (!comment || !comment.trim()) {
      return res.status(400).json({
        message: "Please enter a review comment",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const existingReview = await Review.findOne({
      product: productId,
      user: userId,
    });

    if (existingReview) {
      return res.status(400).json({
        message: "You have already reviewed this product",
      });
    }

    const review = await Review.create({
      product: productId,
      user: userId,
      name: req.user.name || "Customer",
      rating: Number(rating),
      comment: comment.trim(),
    });

    // Update product average rating and review count
    const reviews = await Review.find({ product: productId });

    const averageRating =
      reviews.reduce((total, item) => total + item.rating, 0) /
      reviews.length;

    product.rating = Number(averageRating.toFixed(1));
    product.numReviews = reviews.length;

    await product.save();

    return res.status(201).json({
      message: "Review submitted successfully",
      review,
      rating: product.rating,
      numReviews: product.numReviews,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You have already reviewed this product",
      });
    }

    console.error("Add Review Error:", error);

    return res.status(500).json({
      message: "Failed to submit review",
    });
  }
};


// Get all reviews for a product
export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const reviews = await Review.find({ product: productId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      productId,
      rating: product.rating,
      numReviews: product.numReviews,
      reviews,
    });
  } catch (error) {
    console.error("Get Reviews Error:", error);

    return res.status(500).json({
      message: "Failed to fetch reviews",
    });
  }
};

// Update own product review
export const updateReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user?._id || req.user?.id;

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    if (
      rating === undefined ||
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5",
      });
    }

    if (!comment || !comment.trim()) {
      return res.status(400).json({
        message: "Please enter a review comment",
      });
    }

    const review = await Review.findOne({
      product: productId,
      user: userId,
    });

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    review.rating = Number(rating);
    review.comment = comment.trim();

    await review.save();

    const reviews = await Review.find({ product: productId });

    const averageRating =
      reviews.reduce((total, item) => total + item.rating, 0) /
      reviews.length;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    product.rating = Number(averageRating.toFixed(1));
    product.numReviews = reviews.length;

    await product.save();

    return res.status(200).json({
      message: "Review updated successfully",
      review,
      rating: product.rating,
      numReviews: product.numReviews,
    });
  } catch (error) {
    console.error("Update Review Error:", error);

    return res.status(500).json({
      message: "Failed to update review",
    });
  }
};


// Delete own product review
export const deleteReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user?._id || req.user?.id;

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const review = await Review.findOne({
      product: productId,
      user: userId,
    });

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    await review.deleteOne();

    const reviews = await Review.find({ product: productId });

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const averageRating =
      reviews.length > 0
        ? reviews.reduce((total, item) => total + item.rating, 0) /
          reviews.length
        : 0;

    product.rating = Number(averageRating.toFixed(1));
    product.numReviews = reviews.length;

    await product.save();

    return res.status(200).json({
      message: "Review deleted successfully",
      rating: product.rating,
      numReviews: product.numReviews,
    });
  } catch (error) {
    console.error("Delete Review Error:", error);

    return res.status(500).json({
      message: "Failed to delete review",
    });
  }
};
