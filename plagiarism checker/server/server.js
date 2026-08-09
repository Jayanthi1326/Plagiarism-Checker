// server.js
// Entry point for the Express API.
// For now this just boots the server + connects to MongoDB + a health check route.
// Auth routes, document routes, and the plagiarism-check route get added in later steps.

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json()); // parse JSON request bodies

// Health check route - lets us confirm the server is running
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Plagiarism checker API is running" });
});

// --- Routes will be mounted here in later steps ---
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/documents", require("./routes/documentRoutes"));
// app.use("/api/check", require("./routes/checkRoutes"));
// app.use("/api/submissions", require("./routes/submissionRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
