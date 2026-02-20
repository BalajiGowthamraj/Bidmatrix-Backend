import Review from "../models/review.model.js";
import User from "../models/user.model.js";

export const createReviewService = async (sellerId, userId, rating, comment) => {
  const review = await Review.create({
    sellerId,
    userId,
    rating,
    comment,
  });

  // Recalculate seller rating
  const reviews = await Review.find({ sellerId });

  const avg =
    reviews.reduce((acc, item) => acc + item.rating, 0) / reviews.length;

  await User.findByIdAndUpdate(sellerId, {
    averageRating: avg,
    totalReviews: reviews.length,
  });

  return review;
};