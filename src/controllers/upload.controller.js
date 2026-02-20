import cloudinary from "../config/cloudinary.js";

/* ======================
   Generate Cloudinary Signature
   Frontend uses this to upload directly to Cloudinary
====================== */
export const getUploadSignature = (req, res) => {
  const timestamp = Math.round(Date.now() / 1000);
  const folder = "auction-app";

  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder },
    process.env.CLOUD_API_SECRET,
  );

  res.status(200).json({
    signature,
    timestamp,
    folder,
    apiKey: process.env.CLOUD_API_KEY,
    cloudName: process.env.CLOUD_NAME,
  });
};
