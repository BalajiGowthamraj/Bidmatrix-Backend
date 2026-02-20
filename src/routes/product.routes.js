import express from "express";
import {
  createProduct,
  getMyProducts,
  updateProduct,
  deleteProduct,
  getAllProducts,
} from "../controllers/product.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { productSchema } from "../schemas/product.schema.js";

const router = express.Router();

/* ======================
   Public
====================== */

router.get("/", getAllProducts);

/* ======================
   Seller Protected
====================== */

router.post(
  "/",
  authMiddleware,
  roleMiddleware("seller"),
  validate(productSchema),
  createProduct
);

router.get("/my", authMiddleware, roleMiddleware("seller"), getMyProducts);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("seller"),
  validate(productSchema),
  updateProduct
);

router.delete("/:id", authMiddleware, roleMiddleware("seller"), deleteProduct);

export default router;