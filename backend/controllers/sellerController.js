import jwt from "jsonwebtoken";

// Seller Login Controller
export const loginSeller = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email !== process.env.SELLER_EMAIL ||
      password !== process.env.SELLER_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("sellerToken", token, {
      httpOnly: true,
      secure: true,          // ✅ REQUIRED for Vercel (HTTPS)
      sameSite: "none",      // ✅ REQUIRED for cross-origin
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Seller logged in successfully",
    });
  } catch (error) {
    console.error("loginSeller error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const isSellerAuth = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const logoutSeller = async (req, res) => {
  try {
    res.clearCookie("sellerToken", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    res.status(200).json({
      success: true,
      message: "Seller logged out",
    });
  } catch (error) {
    console.error("logoutSeller error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
