import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  createReview,
  getSellerReviews,
} from "../controllers/review.controller.js";

const router = express.Router();

// Get reviews for a seller (public)
router.get("/seller/:sellerId", getSellerReviews);

// Create a review (authenticated users only)
router.post("/", authMiddleware, createReview);

export default router;
