import { NoteModel } from "../models/note.js";

export const updateNote = async (req, res) => {
  const { noteId } = req.params;
  const { title, description } = req.body;

  try {
    const note = await NoteModel.findById(noteId).select("title description");
    // Validate input
    if (!noteId) {
      return res
        .status(400)
        .json({ message: "Note ID is required", success: false });
    }
    if (!title) {
      return res
        .status(400)
        .json({ message: "Title is required", success: false });
    }

    if ((title == note.title) && (description == note.description)) {
      return res
        .status(200)
        .json({
          message: "Save successful ! No changes detected.",
          success: true,
        });
    }

    const updatedNote = await NoteModel.findByIdAndUpdate(noteId, {
      title,
      description,
    });

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Save successful", note: updatedNote });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};
