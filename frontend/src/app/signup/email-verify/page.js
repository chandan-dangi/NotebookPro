"use client";

import { authService } from "@/api/authApi";
import { useUser } from "@/api/contextApi";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

export default function OTPVerification() {
   const { signupEmail } = useUser();
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [activeIndex, setActiveIndex] = useState(0);

  // Focus on the active input field whenever activeIndex changes
  useEffect(() => {
    const input = document.getElementById(`otp-${activeIndex}`);
    if (input) input.focus();
  }, [activeIndex]);

  const handleChange = (e, index) => {
    const val = e.target.value;
    if (!/^\d?$/.test(val)) return;

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    if (val && index < 5) {
      setActiveIndex(index + 1);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        setActiveIndex(index - 1);
      }
    }
  };

  const router = useRouter();
  const handleSubmit = async () => {
    if (!signupEmail || otp.every(digit => digit === "")) {
      return toast.error("Please fill all fields");
    }
    try {
      const verifyOtp = otp.join("");
      const res = await authService.verifyOtpPost(signupEmail, verifyOtp);
      toast.success(res.data.message || "Email Verify Successfull");
      setTimeout(() => {
        router.push("/login");
      }, 500);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
    setOtp(Array(6).fill(""));
    setActiveIndex(0);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4">
      <h1 className="text-2xl sm:text-[4rem] font-bold mb-4">
        Enter Verification Code
      </h1>
      <p className="text-gray-600 text-[2rem]  mb-6 text-center">
        We've sent a 6-digit code to your email. Please enter it below.
      </p>

      <div className="flex justify-center items-center gap-2 sm:gap-4 mb-6">
        {otp.map((digit, index) => (
          <input
            key={index}
            id={`otp-${index}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            className="w-10 h-12 sm:w-17 sm:h-17 text-center border border-gray-300 rounded-lg text-xl sm:text-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-base sm:text-[2rem] transition cursor-pointer"
      >
        Verify
      </button>
    </div>
  );
}
