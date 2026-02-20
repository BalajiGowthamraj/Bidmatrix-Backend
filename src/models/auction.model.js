import mongoose from "mongoose";

const auctionSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    auctionType: {
      type: String,
      enum: ["traditional", "reverse", "sealed"],
      required: true,
    },

    startingPrice: {
      type: Number,
      required: true,
    },

    currentPrice: {
      type: Number,
      required: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "ended"],
      default: "active",
    },

    winnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    winningBid: {
      type: Number,
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Auction", auctionSchema);
