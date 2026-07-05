const { GoogleGenerativeAI } = require("@google/generative-ai");

// Free-tier Gemini client, used for summary/notes/quiz/flashcards generation.
// Get a free API key at https://aistudio.google.com/app/apikey
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

module.exports = genAI;
