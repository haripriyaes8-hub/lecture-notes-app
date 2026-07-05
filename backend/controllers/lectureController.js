const path = require("path");
const Lecture = require("../models/Lecture");
const {
  transcribeAudio,
  generateSummary,
  generateNotes,
  generateQuiz,
  generateFlashcards,
} = require("../services/aiService");

// @route  POST /api/lecture/upload
// @desc   Upload a lecture audio file, run the full AI pipeline, and save results
const uploadLecture = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No audio file was uploaded" });
  }

  // Create a placeholder record immediately so the frontend can poll/show a
  // processing state while the (potentially slow) AI pipeline runs.
  const lecture = await Lecture.create({
    userId: req.user.id,
    fileName: req.file.originalname,
    title: req.body.title || req.file.originalname,
    status: "processing",
  });

  try {
    const filePath = path.join(__dirname, "..", "uploads", req.file.filename);

    // Step 1: Speech-to-text
    const transcript = await transcribeAudio(filePath);

    // Step 2-5: Run the GPT generations in parallel to keep things fast
    const [summary, notes, quiz, flashcards] = await Promise.all([
      generateSummary(transcript),
      generateNotes(transcript),
      generateQuiz(transcript),
      generateFlashcards(transcript),
    ]);

    lecture.transcript = transcript;
    lecture.summary = summary;
    lecture.notes = notes;
    lecture.quiz = quiz;
    lecture.flashcards = flashcards;
    lecture.status = "completed";
    await lecture.save();

    res.status(201).json(lecture);
  } catch (error) {
    lecture.status = "failed";
    lecture.errorMessage = error.message;
    await lecture.save();
    res.status(500).json({ message: "AI processing failed", error: error.message, lectureId: lecture._id });
  }
};

// @route  GET /api/lectures
// @desc   List all lectures belonging to the logged-in user
const getLectures = async (req, res) => {
  const lectures = await Lecture.find({ userId: req.user.id })
    .select("title fileName status uploadedAt")
    .sort({ uploadedAt: -1 });
  res.json(lectures);
};

// @route  GET /api/lecture/:id
// @desc   Get full details (transcript, summary, notes, quiz, flashcards) for one lecture
const getLectureById = async (req, res) => {
  const lecture = await Lecture.findOne({ _id: req.params.id, userId: req.user.id });
  if (!lecture) {
    return res.status(404).json({ message: "Lecture not found" });
  }
  res.json(lecture);
};

// @route  DELETE /api/lecture/:id
// @desc   Delete a lecture
const deleteLecture = async (req, res) => {
  const lecture = await Lecture.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!lecture) {
    return res.status(404).json({ message: "Lecture not found" });
  }
  res.json({ message: "Lecture deleted successfully" });
};

module.exports = { uploadLecture, getLectures, getLectureById, deleteLecture };
