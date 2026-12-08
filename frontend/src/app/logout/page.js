"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { authService } from "@/api/authApi";
import { toast } from "react-toastify";

export default function LogoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);
      const res = await authService.logout();
      toast.success(res.data.message || "Logout successful");

      router.replace("/");
    } catch (error) {
      console.error("Logout failed", error);
      toast.error(error.response?.data?.message || "Logout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-10 text-center">
        {/* Icon */}
        <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center rounded-full bg-red-100">
          <LogOut size={36} className="text-red-600" />
        </div>

        {/* Title */}
        <h1 className="text-[2.4rem] font-semibold mb-4">Confirm Logout</h1>

        {/* Description */}
        <p className="text-[1.6rem] text-gray-500 mb-8">
          Are you sure you want to log out from your account?
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => router.back()}
            className="flex-1 py-3 text-[1.6rem] rounded-lg border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleLogout}
            disabled={loading}
            className="flex-1 py-3 text-[1.6rem] rounded-lg bg-red-600 text-white hover:bg-red-700 transition disabled:opacity-50"
          >
            {loading ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </div>
  );
}
