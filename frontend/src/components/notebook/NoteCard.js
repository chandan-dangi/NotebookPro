"use client";
import { Trash2, Save } from "lucide-react";
import { useUser } from "@/api/contextApi";
import { curdService } from "@/api/curdApi";
import { toast } from "react-toastify";
import { useState } from "react";
// import DeleteModal from "./DeleteModal";
import Link from "next/link";
import DeleteModal from "../NavBar/delete-mode";

export const NoteCard = ({ note }) => {
  const { updateNote, deleteNote } = useUser();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const maxDescLength = 150;

  // Handle delete note
  const handleDelete = async () => {
    try {
      const res = await curdService.deleteNote(note._id);
      toast.success(res.data.message || "Note deleted successfully");

      // Redirect to home page
      // window.location.href = "/notebook";
      setShowDeleteModal(false);
      // Remove the deleted note from the notes state
      deleteNote(note._id);
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error(error.response?.data?.message || "Failed to delete note");
    }
    setDeleting(true);

    setDeleting(false);
  };

  //Handle update note
  const handleUpdateNote = async (noteId) => {
    try {
      const res = await curdService.updateNote(
        noteId,
        note.title,
        note.description,
      );
      toast.success(res.data.message || "Note updated successfully");
    } catch (error) {
      console.error("Error updating note:", error);
      toast.error(error.response?.data?.message || "Failed to update note");
    }
  };

  // Safety fallbacks
  const safeTitle = note.title || "";
  const safeDesc = note.description || "";

  return (
    <div className="group bg-white rounded-[1.2rem] border border-gray-200 p-[2.4rem] flex flex-col min-h-[22rem] shadow-sm hover:shadow-md transition-all duration-300 relative">
      {/* Header */}
      <div className="flex justify-between items-start mb-[1.2rem]">
        <input
          type="text"
          value={safeTitle}
          onChange={(e) => updateNote(note._id, "title", e.target.value)}
          placeholder="Untitled Note"
          className="font-bold text-[1.8rem] text-gray-900 bg-transparent border-none outline-none w-full placeholder-gray-300 leading-tight"
        />
        <button
          onClick={() => setShowDeleteModal(true)}
          className="p-[0.8rem] text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
        >
          <Trash2 className="w-[1.6rem] h-[1.6rem]" />
        </button>
        <DeleteModal
          open={showDeleteModal}
          loading={deleting}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      </div>

      {/* Body */}
      <div className="flex-1 relative">
        <textarea
          value={safeDesc}
          onChange={(e) => {
            if (e.target.value.length <= maxDescLength) {
              updateNote(note._id, "description", e.target.value);
            }
          }}
          placeholder="Note Description..."
          className="w-full h-full resize-none bg-transparent border-none outline-none text-[1.4rem] text-gray-600 leading-[1.6] placeholder-gray-300"
        />
        {safeDesc.length > 0 && (
          <div className="absolute bottom-0 right-0 text-[1rem] text-gray-300 pointer-events-none">
            {safeDesc.length}/{maxDescLength}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-[1.6rem] pt-[1.4rem] border-t border-gray-100 flex items-center justify-between">
        <Link href={`/notebook/${note._id}`}>
          <span className="text-[1.2rem] text-gray-400 font-medium">
            Created{" "}
            {note.noteCreatedAt
              ? new Date(note.noteCreatedAt).toLocaleDateString()
              : "Unknown"}
          </span>
        </Link>
        <button
          onClick={() => handleUpdateNote(note._id)}
          className="p-[0.8rem] text-gray-400 hover:text-yellow-400 hover:bg-yellow-50 rounded-lg transition-all cursor-pointer"
        >
          <Save className={`w-[1.6rem] h-[1.6rem] `} />
        </button>
      </div>
    </div>
  );
};
