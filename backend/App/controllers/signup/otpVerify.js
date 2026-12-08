import { signUpModel } from "../../models/signup.js";
import TempsignUpModel from "../../models/tempsignup.js";

export const OtpVerify = async (req, res) => {
  const { email, otp } = req.body;
  console.log("OTP Verify Request Body:", otp, email);
  try {
    const tempUser = await TempsignUpModel.findOne({ email });

    if (!tempUser) {
      return res.status(404).json({ message: "User not found or OTP expired" });
    }

    if (tempUser.otp == undefined || tempUser.otp == null) {
      return res
        .status(400)
        .json({ message: "OTP expired, Please signup again" });
    }

    if (tempUser.otp !== otp) {
      return res.status(400).json({ message: "OTP does not match" });
    }

    const permanentUser = new signUpModel({
      name: tempUser.name,
      email: tempUser.email,
      password: tempUser.password,
      loginLogs: tempUser.loginLogs,
    });

    await permanentUser.save();

    await TempsignUpModel.deleteOne({ email });

    res
      .status(201)
      .json({ message: "OTP verified and user registered successfully" });
  } catch (error) {
    console.error("OTP Verification Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
