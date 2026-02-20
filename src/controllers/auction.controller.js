import Auction from "../models/auction.model.js";
import Product from "../models/product.model.js";
import Bid from "../models/bid.model.js";
import { sendAuctionWonEmail } from "../services/email.service.js";

/* ======================
   Create Auction
====================== */
export const createAuction = async (req, res, next) => {
  try {
    const { productId, auctionType, startingPrice, endTime } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const auction = await Auction.create({
      productId,
      sellerId: req.user._id,
      auctionType,
      startingPrice,
      currentPrice: startingPrice,
      endTime,
    });

    res.status(201).json(auction);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Get All Auctions
====================== */
export const getAllAuctions = async (req, res, next) => {
  try {
    const { category, minPrice, maxPrice, auctionType, minRating } = req.query;

    let filter = {};

    if (auctionType) {
      filter.auctionType = auctionType;
    }

    if (minPrice || maxPrice) {
      filter.currentPrice = {};
      if (minPrice) filter.currentPrice.$gte = Number(minPrice);
      if (maxPrice) filter.currentPrice.$lte = Number(maxPrice);
    }

    const auctions = await Auction.find(filter)
      .populate({
        path: "productId",
        match: category ? { category } : {},
      })
      .populate({
        path: "sellerId",
        match: minRating ? { averageRating: { $gte: Number(minRating) } } : {},
      });

    const filtered = auctions.filter((a) => a.productId && a.sellerId);

    res.status(200).json(filtered);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Get Auction By Id
====================== */
export const getAuctionById = async (req, res, next) => {
  try {
    const auction = await Auction.findById(req.params.id)
      .populate("productId")
      .populate("sellerId", "name email averageRating totalReviews")
      .populate("winnerId", "name email");

    if (!auction) return res.status(404).json({ message: "Auction not found" });

    if (auction.endTime < new Date()) {
      auction.status = "ended";
      await auction.save();
    }

    res.status(200).json(auction);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Get My Auctions (Seller)
====================== */
export const getMyAuctions = async (req, res, next) => {
  try {
    const auctions = await Auction.find({ sellerId: req.user._id })
      .populate("productId")
      .populate("winnerId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(auctions);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Close Auction
====================== */
export const closeAuction = async (req, res, next) => {
  try {
    const auction = await Auction.findById(req.params.id).populate("productId");

    if (!auction) return res.status(404).json({ message: "Auction not found" });

    if (auction.sellerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (auction.status === "ended") {
      return res.status(400).json({ message: "Auction is already closed" });
    }

    // Find the winning bid based on auction type
    let winningBid = null;

    if (
      auction.auctionType === "traditional" ||
      auction.auctionType === "sealed"
    ) {
      // Highest bid wins
      winningBid = await Bid.findOne({ auctionId: auction._id })
        .sort({ amount: -1 })
        .populate("userId", "name email");
    } else if (auction.auctionType === "reverse") {
      // Lowest bid wins
      winningBid = await Bid.findOne({ auctionId: auction._id })
        .sort({ amount: 1 })
        .populate("userId", "name email");
    }

    auction.status = "ended";

    if (winningBid) {
      auction.winnerId = winningBid.userId._id;
      auction.winningBid = winningBid.amount;
    }

    await auction.save();

    // Send email to the winner (after saving so auction close isn't blocked)
    let emailSent = false;
    let emailError = null;

    if (winningBid) {
      try {
        await sendAuctionWonEmail(
          winningBid.userId.email,
          winningBid.userId.name,
          auction.productId?.title || "Unknown Product",
          winningBid.amount,
        );
        emailSent = true;
      } catch (emailErr) {
        emailError = emailErr.message;
        console.error("❌ Failed to send winner email:", emailErr.message);
        console.error("   Full error:", emailErr);
      }
    }

    // Populate winner for response
    await auction.populate("winnerId", "name email");

    res.status(200).json({
      message: winningBid
        ? `Auction closed! Winner: ${winningBid.userId.name}`
        : "Auction closed. No bids were placed.",
      emailSent,
      emailError,
      auction,
    });
  } catch (error) {
    next(error);
  }
};
