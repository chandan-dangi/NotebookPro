"use client";
import { Search, Plus, Settings } from "lucide-react";
import { useUser } from "@/api/contextApi";
import { Logo } from "../NavBar/logo";

export const Navbar = () => {
  const { searchQuery, setSearchQuery, addNote } = useUser();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 py-[1.5rem] h-[3rem">
      <div className="max-w-[1400px]  mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo - Left */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Right Side Items */}
          <div className="flex items-center gap-3 flex-1 justify-end h-full">
            {/* Search Bar */}
            <div className="relative w-full max-w-[280px]">
              {/* <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-[1.8rem] h-[1.8rem]" /> */}
              <input
                type="text"
                placeholder="⌕ Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-[4.7rem]  pl-11 pr-4 py-2 bg-gray-100 border-0 rounded-full text-[1.8rem] 
                         focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all 
                         outline-none text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Plus Icon Button */}
            <button
              onClick={addNote}
              className="flex-shrink-0 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Add Note"
            >
              <Plus className="w-[2rem] h-[2rem]" />
            </button>

            {/* Settings Icon Button */}
            <button
              className="flex-shrink-0 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Settings"
            >
              <Settings className="w-[2rem] h-[2rem]" />
            </button>

            {/* User Avatar */}
            <div
              className="flex-shrink-0 w-[3.6rem] h-[3.6rem] rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 
                          flex items-center justify-center text-white font-semibold text-[1.4rem] cursor-pointer shadow-sm"
            >
              P
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
