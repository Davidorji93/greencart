import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, no token",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    if (decoded) {
      // Make sure to set the user object properly
      // If decoded contains id, _id, or userId, structure it appropriately
      req.user = {
        _id: decoded.id || decoded._id || decoded.userId,
        ...decoded
      };
    } else {
      return res.status(401).json({
        success: false,
        message: "Not authorized, invalid token",
      });
    }

    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Not authorized, invalid token",
    });
  }
};

export default authUser;