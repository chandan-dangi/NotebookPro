import mongoose from "mongoose";

const passwordOtp = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },
    otp: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 300,
    },
  },
  {
    versionKey: false,
  }
);

const ForgotPasswordOtpModel = mongoose.model("forgotPasswordOtp", passwordOtp);
export default ForgotPasswordOtpModel;
