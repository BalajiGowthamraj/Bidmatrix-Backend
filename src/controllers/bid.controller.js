import Bid from "../models/bid.model.js";
import Auction from "../models/auction.model.js";

/* ======================
   Place Bid
====================== */
export const placeBid = async (req, res, next) => {
  try {
    const { auctionId, amount } = req.body;

    const auction = await Auction.findById(auctionId);

    if (!auction) return res.status(404).json({ message: "Auction not found" });

    if (auction.status === "ended" || auction.endTime < new Date()) {
      auction.status = "ended";
      await auction.save();
      return res.status(400).json({ message: "Auction has ended" });
    }

    if (auction.auctionType === "traditional") {
      if (amount <= auction.currentPrice) {
        return res
          .status(400)
          .json({ message: "Bid must be higher than current price" });
      }
    }

    if (auction.auctionType === "reverse") {
      if (amount >= auction.currentPrice) {
        return res
          .status(400)
          .json({ message: "Bid must be lower than current price" });
      }
    }

    const bid = await Bid.create({
      auctionId,
      userId: req.user._id,
      amount,
    });

    auction.currentPrice = amount;
    await auction.save();

    res.status(201).json(bid);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Update Bid
====================== */
export const updateBid = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const bid = await Bid.findById(req.params.id);

    if (!bid) return res.status(404).json({ message: "Bid not found" });

    // Only the bid owner can update
    if (bid.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const auction = await Auction.findById(bid.auctionId);

    if (!auction) return res.status(404).json({ message: "Auction not found" });

    if (auction.status === "ended" || auction.endTime < new Date()) {
      return res
        .status(400)
        .json({ message: "Cannot update bid — auction has ended" });
    }

    // Validate new amount
    if (auction.auctionType === "traditional") {
      // Find the highest bid that isn't this one
      const topBid = await Bid.findOne({
        auctionId: bid.auctionId,
        _id: { $ne: bid._id },
      }).sort({ amount: -1 });

      const minRequired = topBid ? topBid.amount : auction.startingPrice;
      if (amount <= minRequired) {
        return res.status(400).json({
          message: `Bid must be higher than ${minRequired}`,
        });
      }
    }

    if (auction.auctionType === "reverse") {
      const bottomBid = await Bid.findOne({
        auctionId: bid.auctionId,
        _id: { $ne: bid._id },
      }).sort({ amount: 1 });

      const maxAllowed = bottomBid ? bottomBid.amount : auction.startingPrice;
      if (amount >= maxAllowed) {
        return res.status(400).json({
          message: `Bid must be lower than ${maxAllowed}`,
        });
      }
    }

    bid.amount = amount;
    await bid.save();

    // Recalculate current price
    await recalculateAuctionPrice(auction);

    const updatedBid = await Bid.findById(bid._id).populate(
      "userId",
      "name email",
    );
    res.status(200).json(updatedBid);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Delete Bid
====================== */
export const deleteBid = async (req, res, next) => {
  try {
    const bid = await Bid.findById(req.params.id);

    if (!bid) return res.status(404).json({ message: "Bid not found" });

    // Only the bid owner can delete
    if (bid.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const auction = await Auction.findById(bid.auctionId);

    if (!auction) return res.status(404).json({ message: "Auction not found" });

    if (auction.status === "ended" || auction.endTime < new Date()) {
      return res
        .status(400)
        .json({ message: "Cannot delete bid — auction has ended" });
    }

    await bid.deleteOne();

    // Recalculate current price
    await recalculateAuctionPrice(auction);

    res.status(200).json({ message: "Bid deleted successfully" });
  } catch (error) {
    next(error);
  }
};

/* ======================
   Helper: Recalculate auction price after bid update/delete
====================== */
const recalculateAuctionPrice = async (auction) => {
  if (
    auction.auctionType === "traditional" ||
    auction.auctionType === "sealed"
  ) {
    const topBid = await Bid.findOne({ auctionId: auction._id }).sort({
      amount: -1,
    });
    auction.currentPrice = topBid ? topBid.amount : auction.startingPrice;
  } else if (auction.auctionType === "reverse") {
    const bottomBid = await Bid.findOne({ auctionId: auction._id }).sort({
      amount: 1,
    });
    auction.currentPrice = bottomBid ? bottomBid.amount : auction.startingPrice;
  }
  await auction.save();
};

/* ======================
   Get Auction Bids
====================== */
export const getAuctionBids = async (req, res, next) => {
  try {
    const bids = await Bid.find({
      auctionId: req.params.auctionId,
    }).populate("userId", "name email");

    res.status(200).json(bids);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Get My Bids
====================== */
export const getMyBids = async (req, res, next) => {
  try {
    const bids = await Bid.find({ userId: req.user._id }).populate("auctionId");

    res.status(200).json(bids);
  } catch (error) {
    next(error);
  }
};
