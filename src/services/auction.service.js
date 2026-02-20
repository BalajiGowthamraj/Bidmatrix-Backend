import Auction from "../models/auction.model.js";

/* ======================
   Check & Update Auction Status
====================== */
export const checkAuctionStatus = async (auction) => {
  if (auction.endTime < new Date()) {
    auction.status = "ended";
    await auction.save();
    throw new Error("Auction has ended");
  }

  return auction;
};

/* ======================
   Close Auction Manually
====================== */
export const closeAuctionService = async (auction, userId) => {
  if (auction.sellerId.toString() !== userId.toString()) {
    throw new Error("Unauthorized to close this auction");
  }

  auction.status = "ended";
  await auction.save();

  return auction;
};