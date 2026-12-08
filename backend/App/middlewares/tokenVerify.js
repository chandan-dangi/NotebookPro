// import { signUpModel } from "../models/signup.js";
import jwt from "jsonwebtoken";
import { signUpModel } from "../models/signup.js";

export const verifyToken = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "No token found" });
  }
  // console.log("Token received in middleware:", token);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await signUpModel.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // User ko data request object ma halne taaki agadi ko route le use garna sakos
    req.user = {
      userId: user._id,
      email: user.email,
    };

    next(); // Agadi ko route function ma pathaune
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Invalid or expired token", error: error.message });
  }
};
