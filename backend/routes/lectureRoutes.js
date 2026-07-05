const express = require("express");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  uploadLecture,
  getLectures,
  getLectureById,
  deleteLecture,
} = require("../controllers/lectureController");

const router = express.Router();

// All lecture routes require a logged-in user
router.use(protect);

router.post("/lecture/upload", upload.single("audio"), uploadLecture);
router.get("/lectures", getLectures);
router.get("/lecture/:id", getLectureById);
router.delete("/lecture/:id", deleteLecture);

module.exports = router;
