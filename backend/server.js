import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import userRouter from "./routes/userRouter.js"
import sellerRouter from "./routes/sellerRouter.js";
import connectCloudinary from "./config/cloudinary.js";
import productRouter from "./routes/productRouter.js";
import cartRouter from "./routes/cartRouter.js";
import addressRouter from "./routes/addressRouter.js";
import orderRouter from "./routes/orderRoutes.js";

dotenv.config();

const app = express(); 
const PORT = process.env.PORT || 3000;

const allowedOrigins = [
  "http://localhost:5173",
  "https://greencart-vtcs.onrender.com"
];

// Connect to DB
await connectDB();
await connectCloudinary()

// Middleware
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser( ))
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Routes
app.use("/api/v1/user", userRouter); 
app.use("/api/v1/seller", sellerRouter); 
app.use("/api/v1/product", productRouter); 
app.use("/api/v1/cart", cartRouter); 
app.use("/api/v1/address", addressRouter); 
app.use("/api/v1/order", orderRouter); 



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;