# Lecture Voice-to-Notes Generator

An MVP web app that turns lecture audio into a transcript, summary, study notes, quiz, and
flashcards using AI. Built with React + Vite + Material UI on the frontend and Node.js + Express +
MongoDB on the backend. **Every resource used is free**: transcription runs on your own machine
with local Whisper, and text generation uses Google Gemini's free API tier.

## Project structure

```
lecture-notes-app/
├── backend/
│   ├── config/          # MongoDB + OpenAI client setup
│   ├── controllers/      # Route handlers (auth, lectures)
│   ├── middleware/        # JWT auth guard, multer upload guard
│   ├── models/            # Mongoose schemas (User, Lecture)
│   ├── routes/            # Express routers
│   ├── services/          # AI pipeline (Whisper + GPT prompts)
│   ├── uploads/            # Uploaded audio files (created automatically)
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/    # Navbar, ProtectedRoute
    │   ├── context/        # Auth, dark mode, toast providers
    │   ├── pages/           # Landing, Login, Register, Dashboard, Upload, Processing, Results
    │   ├── services/        # Axios API client
    │   ├── theme.js
    │   └── main.jsx
    └── vite.config.js
```

## Prerequisites

- Node.js 18+
- Python 3.8+ (for local Whisper transcription)
- `ffmpeg` installed and on your PATH (Whisper needs it to decode audio)
- A MongoDB database (local install or a free MongoDB Atlas cluster — free tier is enough)
- A free Google Gemini API key

## 0. Install local Whisper (free speech-to-text)

This runs entirely on your machine — no API key, no per-request cost.

```bash
pip install openai-whisper
```

Install ffmpeg if you don't have it:

- **Windows**: `winget install ffmpeg` (or download from ffmpeg.org and add it to PATH)
- **Mac**: `brew install ffmpeg`
- **Linux**: `sudo apt install ffmpeg`

Test it worked:

```bash
whisper --help
```

The first time you actually transcribe a file, Whisper will download its model (~150MB for the
"base" model) — this only happens once.

## Get a free Gemini API key

Go to https://aistudio.google.com/app/apikey, sign in with a Google account, and click
"Create API key." Gemini's free tier has generous rate limits — plenty for a student project.

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and fill in:

- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string
- `GEMINI_API_KEY` — your free Gemini key from above

Start the backend:

```bash
npm run dev   # uses nodemon for auto-reload
# or
npm start
```

The API runs on `http://localhost:5000` by default.

## 2. Frontend setup

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` and proxies `/api` requests to the backend automatically
(see `vite.config.js`).

## 3. Using the app

1. Open `http://localhost:5173` and create an account.
2. From the Dashboard, click **Upload a lecture**.
3. Choose an mp3/wav/m4a file, or record directly from your microphone.
4. Wait while the app transcribes the audio and generates your summary, notes, quiz, and
   flashcards.
5. Review everything on the Results page — each tab has Copy and Download buttons.

## Notes on the AI pipeline

- Transcription runs locally via the `whisper` CLI (the "base" model — swap to "small" or
  "medium" in `backend/services/aiService.js` for better accuracy if your machine can handle it;
  bigger models are slower but free either way).
- Summary, notes, quiz, and flashcards are generated with Gemini's `gemini-1.5-flash` model using
  the four prompts specified in the project brief.
- Processing an upload can take anywhere from a few seconds to a couple of minutes depending on
  lecture length and your machine's speed (local transcription is the slowest step) — the
  frontend's Processing page reflects this with an animated pipeline view.
- Because Whisper runs locally, the backend must run on a machine with Python + ffmpeg installed
  (your own laptop is fine — this isn't meant to be deployed to a server for this MVP).

## Environment variables reference

| Variable | Where | Description |
|---|---|---|
| `PORT` | backend | Port the Express server listens on (default 5000) |
| `MONGO_URI` | backend | MongoDB connection string |
| `JWT_SECRET` | backend | Secret used to sign JWTs |
| `JWT_EXPIRES_IN` | backend | Token lifetime, e.g. `7d` |
| `GEMINI_API_KEY` | backend | Free Google Gemini API key for text generation |
| `MAX_UPLOAD_MB` | backend | Max allowed audio upload size in MB |

## Scope

This is intentionally an MVP: one AI provider, three supported audio formats, and a single
GPT model for all four generation tasks. It's meant to demonstrate the full pipeline end-to-end
rather than be a production-grade platform.
