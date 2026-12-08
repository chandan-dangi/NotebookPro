import nodemailer from "nodemailer";

export const sendOtpToEmail = async (email, otp) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.G_MAILID,
        pass: process.env.G_MAIL_APP_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"NotebookPro 👨‍💻" <${process.env.G_MAILID}>`,
      to: email,
      subject: "Your OTP Code for Email Verification",
      html: `
        <h2>🛡 Email Verification Code</h2>
        <p>Your 6-digit OTP code is:</p>
        <h3 style="color: #4f46e5;">${otp}</h3>
        <p>This OTP will expire in 5 minutes.</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ OTP email sent to:", email);
  } catch (error) {
    console.error("❌ Error sending OTP email:", error);
    throw new Error("Failed to send OTP email");
  }
};
