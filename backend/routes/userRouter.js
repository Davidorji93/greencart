import express from "express";
import { registerUser, loginUser, isAuth, logoutUser } from "../controllers/userController.js";
import authUser from "../middleware/authUser.js";

const userRouter = express.Router();

// @route   POST /api/v1/user/register
// @desc    Register a new user
// @access  Public
userRouter.post("/register", registerUser);

// @route   POST /api/v1/user/login
// @desc    Login user
// @access  Public
userRouter.post("/login", loginUser);
// router.get("/profile", authMiddleware, getUserProfile);

// @route   get /api/v1/user/is-auth
// @desc    authenticate  user
// @access  Private
userRouter.get("/is-auth", authUser, isAuth);

// @route   get /api/v1/user/logout
// @desc    logout  user
// @access  Public
userRouter.get("/logout", authUser, logoutUser);

export default userRouter;