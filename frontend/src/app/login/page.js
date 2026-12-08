"use client";
import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import { authService } from "@/api/authApi";

export default function Login() {
  const router = useRouter();
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLogin((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await authService.loginPost(login);
      toast.success(res.data.message || "Login successful!");
      setTimeout(() => {
        router.push("/notebook");
      }, 500);
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Login failed!";
      toast.error(errorMessage);
      console.log("Login error:", errorMessage);
    }
    setLogin({ email: "", password: "" });
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4 ">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-xl transition-all duration-300">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="email"
              className="block text-lg font-semibold text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              name="email"
              id="email"
              onChange={handleChange}
              value={login.email}
              className="w-full p-3 text-[1.5rem] border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div className="relative">
            <label
              htmlFor="password"
              className="block text-lg font-semibold text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
              name="password"
              id="password"
              value={login.password}
              onChange={handleChange}
              className="w-full p-3 text-[1.5rem] border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 pr-12"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-[68%] transform -translate-y-1/2 text-gray-500 cursor-pointer"
            >
              {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
            </span>
          </div>

          <div className="flex justify-end text-[1.3rem]">
            <Link
              href="/forgot-password"
              className="text-purple-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white text-xl font-semibold py-3 rounded-xl hover:bg-blue-700 transition duration-300 cursor-pointer"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center text-[1.3rem] text-gray-700">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="text-purple-600 font-semibold hover:underline"
          >
            Sign up
          </Link>
        </div>

        <div className="mt-4 text-center text-[1.3rem] text-gray-700">Or</div>
        <button
          className="w-full bg-blue-600 text-white text-xl font-medium py-3 rounded-xl hover:bg-blue-700 transition duration-300 mt-4 cursor-pointer"
          onClick={() =>
            (window.location.href = "http://localhost:8000/auth/facebook")
          }
        >
          <div className="w-[70%] flex items-center justify-between pl-[1rem] ">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Facebook_logo_%28square%29.png/960px-Facebook_logo_%28square%29.png"
              alt=""
              className="w-[2.4rem] h-[2.4rem] rounded-full"
            />
            <span> Login with Facebook </span>
          </div>
        </button>
        <button
          className="w-full bg-white text-[#8c8d91] text-xl font-medium py-3 rounded-xl hover:bg-gray-100 transition duration-300 mt-4  border border-gray-300 cursor-pointer"
          onClick={() => {
            window.location.href = "http://localhost:8000/auth/google";
          }}
        >
          <div className="w-[70%] flex items-center justify-between pl-[1rem] ">
            <img
              src="https://imgs.search.brave.com/bsR0bt4yuxmHDjl4VB52IGtmVEAXIORdFkqcPofeswA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzIv/Njc4LzE3Ni9zbWFs/bC9nb29nbGUtbG9n/by1pY29uLWZyZWUt/cG5nLnBuZw"
              alt=""
              className="w-[2.4rem] h-[2.4rem] rounded-full"
            />
            <span>Login with Google</span>
          </div>
        </button>
      </div>
    </div>
  );
}
