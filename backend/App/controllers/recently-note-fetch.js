import { NoteModel } from "../models/note.js";

export const rectlyNoteFetch = async (req, res) => {
  const userId = req.user.userId; // ⚠️ Must match model name exactly
  try {
    const recentNotes = await NoteModel.find({ userId })
      .sort({ noteCreatedAt: -1 })
      .limit(1);
    res.status(200).json({ success: true, data: recentNotes });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error fetching recent notes" });
  }
};
