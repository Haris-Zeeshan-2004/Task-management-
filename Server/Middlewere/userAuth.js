// Middlewere/userAuth.js
import jwt from "jsonwebtoken";
import usermodel from "../Models/user.js";

async function userAuth(req, res, next) {
  try {
    // 1. Cookie se token nikalna
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token not found. Please login.",
      });
    }

    // 2. Token verify karna
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    if (!decoded.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid token. Please login again.",
      });
    }

    // 3. User ko DB se fetch karna
    const user = await usermodel.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 4. User request me set karo
    req.user = user;

    // 5. Next middleware
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
      error: error.message,
    });
  }
}

export default userAuth;
