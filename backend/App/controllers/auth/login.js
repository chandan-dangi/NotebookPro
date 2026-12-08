import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { signUpModel } from "../../models/signup.js";

export const loginAuthetication = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await signUpModel.findOne({ email });
    if (!user) {
      return res.status(403).json({ message: "User does not exist" });
    }
    const passwordCompare = await bcrypt.compare(password, user.password);
    if (!passwordCompare) {
      return res.status(403).json({ message: "Wrong Password" });
    }
    const jwtToken = jwt.sign(
      {
        userId: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "3h" },
    );

    res.cookie("token", jwtToken, {
      httpOnly: true,
      secure: false, // must be true in production with HTTPS
      maxAge: 180 * 60 * 1000,
      sameSite: "lax", // Adjust as needed for your frontend domain sameSite: "none" if frontend is on a different domain and secure: true
    });

    res.status(200).json({
      message: "Login successful",
      isLogin: true,
      user: {
        userId: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};
