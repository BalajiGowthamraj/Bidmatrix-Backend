import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(file, {
      folder: "auction-app",
    });

    return result.secure_url;
  } catch (error) {
    throw new Error("Cloudinary upload failed");
  }
};

export default uploadToCloudinary;