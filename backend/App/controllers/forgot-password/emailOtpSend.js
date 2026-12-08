import crypto from "crypto";
import ForgotPasswordOtpModel from "../../models/forgotPassword.js";
import { signUpModel } from "../../models/signup.js";
import { sendOtpToEmail } from "../signup/sendOtp.js";
import { generateOTP } from "../../utils/generateOtp.js";

export const EmailOtpSend = async (req, res) => {
  const { email } = req.body;
  try {
    const existingUser = await signUpModel.findOne({ email });
    if (!existingUser) {
      return res.status(409).json({ message: "Email does not exist" });
    }

    if (existingUser) {
      await ForgotPasswordOtpModel.deleteOne({ email });
    }

    const otp = generateOTP();

    const forgotOtp = new ForgotPasswordOtpModel({ email, otp });

    await sendOtpToEmail(email, otp);
    await forgotOtp.save();

    res.status(201).json({
      message: "OTP sent to your email for password reset",
    });
  } catch (error) {
    console.error("Email OTP Send Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
