"use client";
import { createContext, useState, useContext, useMemo } from "react";
import { curdService } from "./curdApi";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [signupEmail, setSignupEmail] = useState("");
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // FIXED: Proper async flow for adding notes
  const addNote = async () => {
    try {
      const res = await curdService.createNote({ title: "", description: "" });
      const response = await curdService.getRecentlyCreatedNote();
      const latestNote = response?.data?.data?.[0];

      if (latestNote) {
        setNotes((prev) => [latestNote, ...prev]);
      }
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  // FIXED: Search logic uncommented and made safe
  const filteredNotes = useMemo(() => {
    if (!notes) return [];
    const query = searchQuery.toLowerCase();
    return notes.filter((note) => {
      const title = (note.title || "").toLowerCase();
      const desc = (note.description || "").toLowerCase();
      return title.includes(query) || desc.includes(query);
    });
  }, [notes, searchQuery]);

  const deleteNote = (_id) => {
    setNotes((prev) => prev.filter((note) => note._id !== _id));
  };

  // FIXED: Use _id consistently
  const updateNote = (_id, field, value) => {
    setNotes((prev) =>
      prev.map((note) =>
        note._id === _id ? { ...note, [field]: value } : note,
      ),
    );
  };

  

  return (
    <UserContext.Provider
      value={{
        signupEmail,
        setSignupEmail,
        notes,
        setNotes,
        filteredNotes, // Exported now
        searchQuery,
        setSearchQuery,
        addNote,
        updateNote,
        deleteNote,
        // handleUpdateNote,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
