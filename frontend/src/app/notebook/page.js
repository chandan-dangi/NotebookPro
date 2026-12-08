"use client";
import { useUser } from "@/api/contextApi";
import { Navbar } from "@/components/notebook/Navbar";
import { NoteCard } from "@/components/notebook/NoteCard";
import { NewNoteCard } from "@/components/notebook/NewNoteCard";
import { Footer } from "@/components/notebook/Footer";
import { useEffect } from "react";
import { curdService } from "@/api/curdApi";

export default function Page() {
  const { filteredNotes, setNotes, searchQuery} = useUser();

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const cardDetails = await curdService.getCardDetail();
        // Safety check: undefined/null data handle garne
        if (cardDetails?.data?.data) {
          setNotes(cardDetails.data.data);
        }
      } catch (error) {
        console.error("Error fetching notes:", error);
      }
    };
    fetchNotes();
  }, [setNotes]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[110rem] mx-auto w-full px-5 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Header */}
        <div className="mb-10 sm:mb-14">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
            My Workspace
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-500 max-w-2xl leading-relaxed">
            Organize your thoughts with quiet authority.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* FIX 1: Static child lai explicit key dine */}
          <NewNoteCard key="new-note-card" />

          {/* FIX 2: Conditional rendering hataera direct map garnu 
              Yesle React lai stable key tracking ma help garcha */}
          {(filteredNotes || []).length > 0
            ? (filteredNotes || []).map((note) => (
                <NoteCard key={note._id} note={note} />
              ))
            : // Search query xa tara result xaina bhane matra empty state dekhau
              searchQuery && (
                <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-400">
                  <p className="text-lg font-medium">
                    No notes found matching "{searchQuery}"
                  </p>
                  <p className="text-sm mt-2">
                    Try a different keyword or create a new note.
                  </p>
                </div>
              )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
