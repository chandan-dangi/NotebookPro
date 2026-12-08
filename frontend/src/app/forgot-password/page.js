"use client";
import { authService } from "@/api/authApi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("forgot-password Email:", email);
    try {
      const response = await authService.forgotPassword({ email });
      toast.success(response.data.message || "Password reset email send!");
      setTimeout(() => {
        router.push("/forgot-password/otp-verify");
      }, 300);
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to send password reset email!";
      toast.error(errorMessage);
    }
    setEmail("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-2xl transition-all duration-300">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Forgot Password 🔐
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-[1.3rem] font-semibold text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 text-[1.5rem] border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white text-[1.5rem] font-semibold py-3 rounded-xl hover:bg-purple-700 transition duration-300 cursor-pointer"
          >
            Continue
          </button>
        </form>

        <div className="mt-6 text-center text-[1.3rem] text-gray-600">
          Remembered your password?{" "}
          <Link
            href="/login"
            className="text-purple-600 font-medium hover:underline"
          >
            Go back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
