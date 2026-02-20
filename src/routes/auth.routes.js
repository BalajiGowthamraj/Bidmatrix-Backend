import express from "express";
import { register, login, getProfile } from "../controllers/auth.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { registerSchema, loginSchema } from "../schemas/auth.schema.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

/* ======================
   Auth Routes
====================== */

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/profile", authMiddleware, getProfile);

export default router;
