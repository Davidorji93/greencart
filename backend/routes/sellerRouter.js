import express from "express";
import {
  loginSeller,
  logoutSeller,
  isSellerAuth,
} from "../controllers/sellerController.js";
import authSeller from "../middleware/authSeller.js";


const sellerRouter = express.Router();

// Seller Login
sellerRouter.post("/login", loginSeller);

// Seller Logout
sellerRouter.post("/logout", logoutSeller);

// Check if seller is authenticated
// Protect this route with authSeller middleware
sellerRouter.get("/is-auth", authSeller, isSellerAuth);

export default sellerRouter;