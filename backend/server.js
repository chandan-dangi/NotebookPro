import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import passport from "passport";
import router from "./App/routes/router.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000", // Wildcard '*' ko sato exact frontend URL rakhne
    credentials: true, // Cookies allow garna yo must chha
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Custom-Header"],
  }),
);
app.use(cookieParser()); // Middleware to parse cookies
app.use(express.json()); // Middleware to parse JSON bodies
app.use(passport.initialize()); // Initialize Passport middleware

const MongooseURL = process.env.DB_URL;
mongoose
  .connect(MongooseURL)
  .then(() => console.log("✅ Mongoose connected"))
  .catch((err) => console.error("❌ Mongoose connection error:", err));

app.use("/api", router);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
