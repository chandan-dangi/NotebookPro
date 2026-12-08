"use client";

import { useState } from "react";
import { Menu, X, Settings, LogOut } from "lucide-react";
import Link from "next/link";

export default function MenuButton() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Menu Icon Button */}
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg hover:bg-gray-100 p-3 px-4 rounded-xl bg-white border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 cursor-pointer"
      >
        <Menu size={28} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 z-40"
        />
      )}

      {/* Slide Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[25rem] bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-[2rem] font-semibold">Menu</h3>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <X size={28} />
          </button>
        </div>

        {/* Menu List */}
        <div className="p-4 space-y-4">
          <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-gray-100 transition">
            <Settings size={25} />
            <span className="text-[2rem] font-semibold ">Settings</span>
          </button>

          <Link href="/logout" className="block">
            <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-red-100 text-red-600 transition">
              <LogOut size={25} />
              <span className="text-[2rem] font-semibold ">Logout</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

<button className="p-3 px-4 rounded-xl bg-white border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 cursor-pointer">
  <Menu size={28} />
</button>;
