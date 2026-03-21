import express from "express";
import authUser from "../middleware/authUser.js";
import {
  updateCart,
} from "../controllers/cartController.js";

const cartRouter = express.Router();

// Update cart (add/update/remove item)
cartRouter.post("/update", authUser, updateCart);


export default cartRouter;