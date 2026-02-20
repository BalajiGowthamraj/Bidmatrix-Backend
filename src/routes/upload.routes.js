import express from "express";
import { getUploadSignature } from "../controllers/upload.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const router = express.Router();

// Only authenticated sellers can request an upload signature
router.get(
  "/signature",
  authMiddleware,
  roleMiddleware("seller"),
  getUploadSignature,
);

export default router;
