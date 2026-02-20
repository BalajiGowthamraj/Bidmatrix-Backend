import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import auctionRoutes from "./routes/auction.routes.js";
import bidRoutes from "./routes/bid.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import uploadRoutes from "./routes/upload.routes.js";

import errorHandler from "./middlewares/error.middleware.js";

const app = express();

/* ======================
   Global Middlewares
====================== */

// Security headers
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
});
app.use(limiter);

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "https://bidmatrixx.netlify.app",
    credentials: true,
  }),
);

// JSON parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger
app.use(morgan("dev"));

/* ======================
   Routes
====================== */

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auctions", auctionRoutes);
app.use("/api/bids", bidRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/upload", uploadRoutes);

/* ======================
   Health Check Route
====================== */

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Auction API running successfully 🚀",
  });
});

/* ======================
   Global Error Handler
====================== */

app.use(errorHandler);

export default app;
