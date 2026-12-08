"use client";
import { Plus } from "lucide-react";
import { useUser } from "@/api/contextApi";

export const NewNoteCard = () => {
  const { addNote } = useUser();

  

  return (
    <button
      onClick={addNote}
      className="min-h-[22rem] rounded-[1.2rem] border-2 border-dashed border-gray-300 bg-gray-50/50 hover:bg-blue-50/30 hover:border-blue-300 flex flex-col items-center justify-center gap-[1.2rem] transition-all duration-300 group"
    >
      <div className="w-[4.8rem] h-[4.8rem] rounded-full bg-white group-hover:bg-blue-100 flex items-center justify-center shadow-sm transition-colors">
        <Plus className="w-[2.4rem] h-[2.4rem] text-gray-400 group-hover:text-blue-500" />
      </div>
      <span className="text-[1.1rem] font-bold tracking-[0.15rem] text-gray-400 group-hover:text-blue-500 uppercase">
        New Note
      </span>
    </button>
  );
};
