const { exec } = require("child_process");
const util = require("util");
const path = require("path");
const fs = require("fs");
const genAI = require("../config/gemini");

const execAsync = util.promisify(exec);

// ----- Speech-to-text: local Whisper (free, runs on your machine, no API key) -----
// Requires the `openai-whisper` Python package to be installed:
//   pip install openai-whisper
// and ffmpeg to be installed and on your PATH.
const transcribeAudio = async (filePath) => {
  const outputDir = path.dirname(filePath);
  const baseName = path.basename(filePath, path.extname(filePath));

  // Runs the local whisper CLI. "base" model is a good free speed/accuracy tradeoff
  // for lecture audio; use "small" or "medium" for better accuracy if your machine can handle it.
  await execAsync(
    `whisper "${filePath}" --model base --output_format txt --output_dir "${outputDir}" --fp16 False`,
    { maxBuffer: 1024 * 1024 * 20 }
  );

  const transcriptPath = path.join(outputDir, `${baseName}.txt`);
  const transcript = fs.readFileSync(transcriptPath, "utf-8");

  // Clean up whisper's generated file, we only need the text in memory
  fs.unlink(transcriptPath, () => {});

  return transcript.trim();
};

// ----- Text generation: Gemini free tier -----

const model = () => genAI.getGenerativeModel({ model: "gemini-flash-latest" });

const askGemini = async (systemPrompt, transcript) => {
  const result = await model().generateContent(
    `${systemPrompt}\n\nLecture transcript:\n${transcript}`
  );
  return result.response.text();
};

// The four AI prompts requested in the project spec.
const generateSummary = (transcript) =>
  askGemini(
    "Summarize this lecture into concise bullet points suitable for revision.",
    transcript
  );

const generateNotes = (transcript) =>
  askGemini(
    "Convert this lecture into organized study notes with headings and important concepts.",
    transcript
  );

const generateQuiz = (transcript) =>
  askGemini(
    "Generate 10 multiple-choice questions with answers based on this lecture. Format each question clearly with labeled options (A, B, C, D) and mark the correct answer.",
    transcript
  );

const generateFlashcards = (transcript) =>
  askGemini(
    "Generate flashcards in Question -> Answer format based on this lecture. Produce at least 10 flashcards, one per line.",
    transcript
  );

module.exports = {
  transcribeAudio,
  generateSummary,
  generateNotes,
  generateQuiz,
  generateFlashcards,
};
