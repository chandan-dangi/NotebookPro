import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, default: "Untitled Note" },
    description: { type: String, default: "" },
    content: { type: String, default: "" },
    noteCreatedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "signUp", // ⚠️ Must match model name exactly
      required: true,
    },
  },
  {
    versionKey: false,
  },
);

export const NoteModel = mongoose.model("note", noteSchema);
