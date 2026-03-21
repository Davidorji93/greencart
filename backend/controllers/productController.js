import Product from "../models/Product.js";
import { v2 as cloudinary } from "cloudinary";

// Add Product
export const addProduct = async (req, res) => {
  try {
    // Check if productData exists
    if (!req.body.productData) {
      return res.status(400).json({
        success: false,
        message: "Product data is missing",
      });
    }

    let productData = JSON.parse(req.body.productData);

    const images = req.files;

    if (!images || images.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No images uploaded",
      });
    }

    // Upload images to cloudinary
    const imagesUrl = await Promise.all(
      images.map(async (item) => {
        const result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );

    // Save product
    const newProduct = await Product.create({
      ...productData,
      image: imagesUrl,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error("addProduct error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Get all products
export const productList = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ success: true, products });
  } catch (error) {
    console.error("productList error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get product by ID
export const productById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({ success: true, product });
  } catch (error) {
    console.error("productById error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Change stock
export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;

    await Product.findByIdAndUpdate(id, { inStock });

    res.status(200).json({
      success: true,
      message: "Stock updated successfully",
    });
  } catch (error) {
    console.error("changeStock error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};