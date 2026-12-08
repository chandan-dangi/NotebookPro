import { NoteModel } from "../models/note.js";

export const createNote = async (req, res) => {
  try {
    const userId = req.user.userId;

    const noteCreatedAt = new Date();
    const newNote = new NoteModel({
      userId,
      noteCreatedAt,
    });
    await newNote.save();

    // Return the newly created note
    const recentNotes = await NoteModel.find({ userId })
      .sort({ noteCreatedAt: -1 })
      .select("_id")
      .limit(1);
    res
      .status(201)
      .json({ message: "Note created successfully", id: recentNotes[0]._id });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};
