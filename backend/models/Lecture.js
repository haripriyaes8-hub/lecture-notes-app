const mongoose = require("mongoose");

const LectureSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: "Untitled Lecture",
  },
  status: {
    type: String,
    enum: ["processing", "completed", "failed"],
    default: "processing",
  },
  transcript: {
    type: String,
    default: "",
  },
  summary: {
    type: String,
    default: "",
  },
  notes: {
    type: String,
    default: "",
  },
  quiz: {
    type: String,
    default: "",
  },
  flashcards: {
    type: String,
    default: "",
  },
  errorMessage: {
    type: String,
    default: "",
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Lecture", LectureSchema);
