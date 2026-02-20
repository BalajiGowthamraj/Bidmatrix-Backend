import Product from "../models/product.model.js";

/* ======================
   Create Product
====================== */
export const createProduct = async (req, res, next) => {
  try {
    const { title, description, category, images } = req.body;

    // images are already Cloudinary URLs uploaded from the frontend
    const product = await Product.create({
      sellerId: req.user._id,
      title,
      description,
      category,
      images: images || [],
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Get All Products
====================== */
export const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find().populate("sellerId", "name email");
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Get My Products
====================== */
export const getMyProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ sellerId: req.user._id });
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Update Product
====================== */
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.sellerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    Object.assign(product, req.body);

    await product.save();

    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

/* ======================
   Delete Product
====================== */
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.sellerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await product.deleteOne();

    res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    next(error);
  }
};
