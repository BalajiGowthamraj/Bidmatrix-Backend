import Bid from "../models/bid.model.js";
import Auction from "../models/auction.model.js";
import User from "../models/user.model.js";
import { sendOutbidEmail } from "./email.service.js";
import { checkAuctionStatus } from "./auction.service.js";

/* ======================
   Place Bid Service
====================== */
export const placeBidService = async (auctionId, amount, userId) => {
  const auction = await Auction.findById(auctionId).populate("productId");

  if (!auction) {
    throw new Error("Auction not found");
  }

  if (auction.status === "ended") {
    throw new Error("Auction already ended");
  }

  await checkAuctionStatus(auction);

  let previousHighestBid = null;

  // Find previous highest bid (for traditional)
  if (auction.auctionType === "traditional") {
    if (amount <= auction.currentPrice) {
      throw new Error("Bid must be higher than current price");
    }

    previousHighestBid = await Bid.findOne({ auctionId })
      .sort({ amount: -1 })
      .populate("userId");
  }

  // Reverse auction logic
  if (auction.auctionType === "reverse") {
    if (amount >= auction.currentPrice) {
      throw new Error("Bid must be lower than current price");
    }

    previousHighestBid = await Bid.findOne({ auctionId })
      .sort({ amount: 1 })
      .populate("userId");
  }

  // Sealed bid (just store, no validation against current price)
  if (auction.auctionType === "sealed") {
    // No price validation here
  }

  const bid = await Bid.create({
    auctionId,
    userId,
    amount,
  });

  // Update current price (except sealed, optional logic)
  if (auction.auctionType !== "sealed") {
    auction.currentPrice = amount;
    await auction.save();
  }

  // Send outbid email (if someone was leading)
  if (previousHighestBid && previousHighestBid.userId.email) {
    await sendOutbidEmail(
      previousHighestBid.userId.email,
      auction.productId.title
    );
  }

  return bid;
};