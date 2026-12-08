import { UAParser } from "ua-parser-js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { sendOtpToEmail } from "./sendOtp.js";
import TempsignUpModel from "../../models/tempsignup.js";
import { signUpModel } from "../../models/signup.js";
import { generateOTP } from "../../utils/generateOtp.js";

export const Signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await signUpModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const tempSignup = await TempsignUpModel.findOne({ email });
    if (tempSignup) {
      return res
        .status(409)
        .json({ message: "User already exists in temporary signup" });
    }

    // Generate a 6-digit OTP
    const otp = generateOTP();

    // Log user agent details
    const parser = new UAParser(req.headers["user-agent"]);
    const uaResult = parser.getResult();

    const ipAddress =
      req.headers["x-forwarded-for"] || req.connection.remoteAddress;

    const loginLog = {
      ipAddress,
      deviceType: uaResult.device.type || "Desktop",
      os: {
        name: uaResult.os.name,
        version: uaResult.os.version,
      },
      browser: {
        name: uaResult.browser.name,
        version: uaResult.browser.version,
      },
      loginTime: new Date().toLocaleString(),
    };

    const hashing = await bcrypt.hash(password, 10);

    const newUser = new TempsignUpModel({
      name,
      email,
      password: hashing,
      loginLogs: [loginLog],
      otp,
    });

    await sendOtpToEmail(email, otp);

    await newUser.save();
    res.status(201).json({
      message:
        "User Data Save successfully. OTP sent to email for verification.",
      email: email,
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
