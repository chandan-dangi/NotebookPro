"use client";
import { authService } from "@/api/authApi";
import { useUser } from "@/api/contextApi";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Signup() {
  const router = useRouter();
  const { setSignupEmail } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [signup, setSignup] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Handle input change for all fields (name, email, password)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignup((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Validation check (Data khali chha ki?)
    if (!signup.email || !signup.password) {
      return toast.error("Please fill all fields");
    }

    try {
      // 2. Send Request
      const res = await authService.signupPost(signup);

      toast.success(res.data.message || "Signup successful!");

      // 3. Save Response Data (Email) to Context for later use in OTP verification step
      
      setSignupEmail(res.data.email);

      // 4. Success Case: Clear form
      setSignup({ name: "", email: "", password: "" });

      // 5. Redirect to OTP Verification page after a short delay
      setTimeout(() => {
        router.push("/signup/email-verify");
      }, 1500); // User can see the success message before redirecting
    } catch (error) {
      // 6. Detailed Error Logging
      const errorMsg = error?.response?.data?.message || "Signup failed";
      toast.error(errorMsg);
      console.error("Signup Error:", error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-[100vh] flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-[35rem] ">
        <h2 className="text-[2rem] font-bold mb-6 text-center text-gray-800">
          Create Account
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="name"
              className={`block text-[1.5rem] font-medium text-gray-700  `}
            >
              Full Name
            </label>
            <input
              onChange={handleChange}
              value={signup.name}
              type="text"
              id="name"
              name="name"
              className="mt-1 w-full px-[1rem] py-[.5rem] text-[1.5rem] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className={`block text-[1.5rem] font-medium text-gray-700  `}
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={signup.email}
              onChange={handleChange}
              className="mt-1 w-full px-[1rem] py-[.5rem] text-[1.5rem] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className={`block text-[1.5rem] font-medium text-gray-700 font-roboto`}
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={signup.password}
                onChange={handleChange}
                className="mt-1 w-full px-[1rem] pr-[3rem] py-[.5rem] text-[1.5rem] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500"
              >
                {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white text-[1.5rem]  py-2 rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-[1.5rem] text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
