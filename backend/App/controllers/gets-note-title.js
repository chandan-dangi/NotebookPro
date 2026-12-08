import { NoteModel } from "../models/note.js";

export const getsNotesTitle = async (req, res) => {
  const userId = req.user.userId;
  try {
    const notes = await NoteModel.find({ userId }).select("title");
    notes.sort((a, b) => a.title.localeCompare(b.title));
    if (!notes || notes.length === 0) {
      res.status(200).json({
        notes: notes || [],
      });
    }
    res.status(200).json({ notes });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};
