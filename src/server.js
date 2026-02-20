import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { verifyEmailTransporter } from "./config/email.js";
import app from "./app.js";

dotenv.config();

/* ======================
   Connect Database
====================== */

connectDB();

/* ======================
   Verify Email
====================== */

verifyEmailTransporter();

/* ======================
   Start Server
====================== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
