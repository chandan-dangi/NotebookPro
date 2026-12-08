import bcrypt from "bcrypt";
import { signUpModel } from "../../models/signup.js";
import ForgotPasswordOtpModel from "../../models/forgotPassword.js";

export const ForgotPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const user = await signUpModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const existingOtpDoc = await ForgotPasswordOtpModel.findOne({ email }).sort(
      { createdAt: -1 },
    );

    if (!existingOtpDoc) {
      return res.status(409).json({ message: "OTP expired or not found" });
    }

    if (existingOtpDoc.otp !== otp) {
      return res.status(400).json({ message: "OTP does not match" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    await user.save();

    await ForgotPasswordOtpModel.deleteMany({ email });

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (err) {
    console.error("Error in ForgotPassword:", err);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
