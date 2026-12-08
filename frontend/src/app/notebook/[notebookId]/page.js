"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/NavBar/logo";
import SaveButton from "@/components/NavBar/save-button";
import { curdService } from "@/api/curdApi";
import { useParams } from "next/navigation";
import { toast } from "react-toastify";

export default function Page() {
  const params = useParams();
  const [content, setContent] = useState("");
  const { notebookId } = params;
  console.log("notebookId:", notebookId);

  const saveNote = async () => {
    try {
      const res = await curdService.updateNoteContent(notebookId, content);
      // toast.success(res.data.message || "Note content updated successfully");
      // console.log("Note updated:", res);
    } catch (error) {
      console.error("Error updating note:", error);
      toast.error(error.response?.data?.message || "Failed to update note content");
    }
  };

  useEffect(() => {
    const getNoteContent = async () => {
      const res = await curdService.getNoteContent(notebookId);
      setContent(res?.data?.data?.note.content);
      console.log("Note content:", res?.data?.data?.note.content);
    };
    getNoteContent();
  }, []);

  return (
    <div className=" bg-[#fafafa] flex flex-col overflow-hidden">
      {/* ================= Navbar ================= */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[6rem] max-w-[140rem] items-center justify-between px-[2rem] sm:px-[3rem] lg:px-[4rem]">
          <Logo />

          <SaveButton onClick={saveNote} />
        </div>
      </header>

      {/* ================= Editor ================= */}
      <main className="flex-1 bg-white">
        <textarea
          placeholder="Start writing..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          spellCheck={false}
          className="w-full h-[calc(100vh-7rem)] resize-none border-none outline-none bg-white px-[2rem] py-[2rem] text-[1.8rem] leading-[1.8] placeholder:text-gray-400 text-gray-900 font-normal"
        />
      </main>
    </div>
  );
}
