import jwt from "jsonwebtoken";

// Seller Login Controller
export const loginSeller = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }
    if (
      email === process.env.SELLER_EMAIL &&
      password === process.env.SELLER_PASSWORD
    ) {
      const token = jwt.sign({ email }, process.env.JWT_SECRET, {
        expiresIn: "7d",
      });

      res.cookie("sellerToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });

      return res.status(200).json({
        success: true,
        message: "Seller logged in successfully",
      });
    }
  } catch (error) {
    console.error("loginSeller error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error",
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
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Seller logged out successfully",
    });
  } catch (error) {
    console.error("logoutSeller error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
