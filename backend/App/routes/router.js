import express from "express";
import { signupValidation } from "../middlewares/signupValidation.js";
import { Signup } from "../controllers/signup/signup.js";
import { OtpVerify } from "../controllers/signup/otpVerify.js";
import { loginAuthetication } from "../controllers/auth/login.js";
import { EmailOtpSend } from "../controllers/forgot-password/emailOtpSend.js";
import { ForgotPassword } from "../controllers/forgot-password/forgotPassword.js";
import { createNote } from "../controllers/notes.js";
import { verifyToken } from "../middlewares/tokenVerify.js";
import { updateNote } from "../controllers/update-note.js";
import { getsNotes } from "../controllers/gets-notes.js";
import { deleteNote } from "../controllers/delete-notes.js";
import { getsNotesTitle } from "../controllers/gets-note-title.js";
import { logoutController } from "../controllers/auth/logout.js";
import { getsCardDetail } from "../controllers/gets-card-detail.js";
import { rectlyNoteFetch } from "../controllers/recently-note-fetch.js";
import { updateContent } from "../controllers/update-content.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("I am a home routes");
});
router.get("/notes/:noteId", verifyToken, getsNotes);
router.get("/notes-title", verifyToken, getsNotesTitle);
router.get("/carddetails", verifyToken, getsCardDetail);
router.get("/recently-created-note", verifyToken, rectlyNoteFetch);

router.post("/signup", signupValidation, Signup);
router.post("/otp-verify", OtpVerify);
router.post("/login", loginAuthetication);
router.post("/forgot-password", EmailOtpSend);
router.post("/notes", verifyToken, createNote);
router.post("/logout", verifyToken, logoutController);
router.post("/notes/:noteId", verifyToken, updateContent);
router.put("/forgot-password/change", ForgotPassword);
router.put("/notes/:noteId", verifyToken, updateNote);
router.delete("/notes/:noteId", verifyToken, deleteNote);

export default router;
