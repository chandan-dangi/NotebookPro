import mongoose from "mongoose";

const loginLogSchema = new mongoose.Schema(
  {
    loginTime: {
      type: String,
      required: true,
    },
    ipAddress: { type: String, required: true },
    deviceType: { type: String, default: "Desktop" },
    os: {
      name: String,
      version: String,
    },
    browser: {
      name: String,
      version: String,
    },
  },
  { _id: false }
);

const tempSignUpSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    otp: { type: String, required: true },
    loginLogs: {
      type: [loginLogSchema],
      default: [],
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

const TempsignUpModel = mongoose.model("tempSignUp", tempSignUpSchema);
export default TempsignUpModel;
