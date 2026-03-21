import express from "express";
import authUser from "../middleware/authUser.js";
import { addAddress, getAddresses } from "../controllers/addressController.js";

const addressRouter = express.Router();

// Add new address
addressRouter.post("/add", authUser, addAddress);

// Get all addresses for logged-in user
addressRouter.get("/get-addresses", authUser, getAddresses);

export default addressRouter;