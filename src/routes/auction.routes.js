import express from "express";
import {
  createAuction,
  getAllAuctions,
  getAuctionById,
  getMyAuctions,
  closeAuction,
} from "../controllers/auction.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { auctionSchema } from "../schemas/auction.schema.js";

const router = express.Router();

/* ======================
   Public
====================== */

router.get("/", getAllAuctions);

/* ======================
   Seller Protected
====================== */

router.get("/my", authMiddleware, roleMiddleware("seller"), getMyAuctions);

/* ======================
   Public (param route must come after /my)
====================== */

router.get("/:id", getAuctionById);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("seller"),
  validate(auctionSchema),
  createAuction,
);

router.patch(
  "/:id/close",
  authMiddleware,
  roleMiddleware("seller"),
  closeAuction,
);

export default router;
