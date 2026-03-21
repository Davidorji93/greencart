import express from "express";
import{ upload }from "../config/multer.js";
import {
  addProduct,
  productList,
  productById,
  changeStock,
} from "../controllers/productController.js";
import authSeller from "../middleware/authSeller.js";

const productRouter = express.Router();

// Add a new product (with multiple images)
productRouter.post("/add", upload.array(["images"]), authSeller, addProduct);;

// Update stock availability
productRouter.post("/stock", authSeller, changeStock);

// Get all products
productRouter.get("/list", productList);

// Get a product by ID
productRouter.get("/:id", productById); // also change to GET

export default productRouter;