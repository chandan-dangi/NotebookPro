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

const signUpSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    loginLogs: {
      type: [loginLogSchema],
      default: [],
    },
  },
  {
    versionKey: false,
  }
);

export const signUpModel = mongoose.model("signUp", signUpSchema);

