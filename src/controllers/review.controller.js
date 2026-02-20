import { createReviewService } from "../services/review.service.js";
import Review from "../models/review.model.js";

export const createReview = async (req, res, next) => {
  try {
    const { sellerId, rating, comment } = req.body;

    // Prevent seller from reviewing themselves
    if (sellerId === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot review yourself" });
    }

    // Check if user already reviewed this seller
    const existing = await Review.findOne({
      sellerId,
      userId: req.user._id,
    });
    if (existing) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this seller" });
    }

    const review = await createReviewService(
      sellerId,
      req.user._id,
      rating,
      comment,
    );

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Get Reviews for a Seller
====================== */
export const getSellerReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ sellerId: req.params.sellerId })
      .populate("userId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
};
