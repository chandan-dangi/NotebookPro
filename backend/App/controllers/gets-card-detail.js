import { NoteModel } from "../models/note.js";

export const getsCardDetail = async (req, res) => {
  const userId = req.user.userId;
  try {
    const cardDetails = await NoteModel.find({ userId })
      .sort({ noteCreatedAt: -1 })
      .select("title description noteCreatedAt");
    res.status(200).json({ data: cardDetails });
  } catch (error) {
    res.status(500).json({ message: "Error fetching card details" });
    return error.message;
  }
};
