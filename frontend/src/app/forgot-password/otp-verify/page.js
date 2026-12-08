"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { authService } from "@/api/authApi";

function ResetPasswordForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    new: false,
    confirm: false,
  });

  const [loading, setLoading] = useState(false);
  // const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { email, otp, newPassword, confirmPassword } = formData;
    if (newPassword !== confirmPassword) {
      setLoading(false);
      toast.error("Passwords do not match.");
      return;
    }

    try {
      const res = await authService.forgotPasswordChange({
        email,
        otp,
        newPassword,
      });
      toast.success(res.data.message || "Password changed Successfully!");
      setTimeout(() => {
        router.push("/login");
      });
      setFormData({
      email: "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
    });
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Failed to reset password!";
      toast.error(errorMessage);
    }

    

    setLoading(false);
  };

  const inputStyle =
    "w-full mt-[0.4rem] px-[1.6rem] py-[1.2rem] border border-gray-300 rounded-[0.8rem] text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-[1.6rem]">
      <div className="bg-white p-[2.4rem] sm:p-[3.2rem] rounded-[1.2rem] shadow-md w-full max-w-[36rem]">
        <h2 className="text-[2rem] font-bold text-center mb-[2rem]">
          Reset Your Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-[2rem]">
          <div>
            <label className="block text-[1.4rem] font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={inputStyle}
            />
          </div>

          <div>
            <label className="block text-[1.4rem] font-medium text-gray-700">
              OTP
            </label>
            <input
              type="text"
              name="otp"
              required
              maxLength={6}
              value={formData.otp}
              onChange={handleChange}
              className={inputStyle}
            />
          </div>

          <div className="relative">
            <label className="block text-[1.4rem] font-medium text-gray-700">
              New Password
            </label>
            <input
              type={showPassword.new ? "text" : "password"}
              name="newPassword"
              required
              value={formData.newPassword}
              onChange={handleChange}
              className={inputStyle}
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility("new")}
              className="absolute top-[65%] right-[1.6rem] -translate-y-1/2 text-gray-500 hover:text-gray-700"
              aria-label={showPassword.new ? "Hide password" : "Show password"}
            >
              {showPassword.new ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="relative">
            <label className="block text-[1.4rem] font-medium text-gray-700">
              Confirm Password
            </label>
            <input
              type={showPassword.confirm ? "text" : "password"}
              name="confirmPassword"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className={inputStyle}
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility("confirm")}
              className="absolute top-[65%] right-[1.6rem] -translate-y-1/2 text-gray-500 hover:text-gray-700"
              aria-label={
                showPassword.confirm ? "Hide password" : "Show password"
              }
            >
              {showPassword.confirm ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-[1.2rem] rounded-[0.8rem] font-semibold text-[1.6rem] hover:bg-blue-700 transition cursor-pointer"
          >
            {loading ? "Submitting..." : "Change Password"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPasswordForm;
