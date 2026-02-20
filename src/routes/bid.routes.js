import express from "express";
import {
  placeBid,
  updateBid,
  deleteBid,
  getAuctionBids,
  getMyBids,
} from "../controllers/bid.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { bidSchema } from "../schemas/bid.schema.js";

const router = express.Router();

/* ======================
   Bid Routes
====================== */

// Place bid
router.post("/", authMiddleware, validate(bidSchema), placeBid);

// Get logged-in user's bids (must be before /:id)
router.get("/my", authMiddleware, getMyBids);

// Get bids for specific auction
router.get("/auction/:auctionId", getAuctionBids);

// Update bid
router.put("/:id", authMiddleware, updateBid);

// Delete bid
router.delete("/:id", authMiddleware, deleteBid);

export default router;
