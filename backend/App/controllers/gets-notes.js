import { NoteModel } from "../models/note.js";

export const getsNotes = async (req, res) => {
  const userId = req.user.userId;
  const { noteId } = req.params;
  try {
    const note = await NoteModel.findOne({ _id: noteId, userId }).select(
      "content",
    );
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({data:{note}});
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};
