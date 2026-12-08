import { NoteModel } from "../models/note.js";

export const deleteNote = async (req, res) => {
  const { noteId } = req.params;
  const userId = req.user.userId;
  try {
    const deletedNote = await NoteModel.findOneAndDelete({
      _id: noteId,
      userId,
    });
    if (!deletedNote) {
      return res
        .status(404)
        .json({ message: "Note not found or unauthorized access" });
    }
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Internal Server Error",
        success: false,
        error: error.message,
      });
  }
};
