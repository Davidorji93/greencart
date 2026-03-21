import express from "express";
import {
  placeOrderCOD,
  placeOrderPayStack,
  getUserOrders,
  getAllOrders,
  verifyPaystackPayment,
} from "../controllers/orderController.js";
import authSeller from "../middleware/authSeller.js";
import authUser from "../middleware/authUser.js";

const orderRouter = express.Router();

// Place a COD order
orderRouter.post("/place-order-cod", authUser, placeOrderCOD);

// Place a Online (payStack) order
orderRouter.post("/place-order-paystack", authUser, placeOrderPayStack);

//  Verify payment 
orderRouter.get("/verify-payment", verifyPaystackPayment);

// Get all orders for the logged-in user
orderRouter.get("/user/my-orders", authUser, getUserOrders);



//Get all orders (for seller/admin)
orderRouter.get("/seller/all-orders", authSeller, getAllOrders);

export default orderRouter;