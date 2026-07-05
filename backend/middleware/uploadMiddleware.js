const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Store uploaded audio files on disk with a unique, collision-safe name
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

// Only allow the audio formats mentioned in the spec: mp3, wav, m4a
const allowedExtensions = [".mp3", ".wav", ".m4a"];

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file type. Please upload mp3, wav, or m4a files."));
  }
};

const maxUploadMB = Number(process.env.MAX_UPLOAD_MB) || 25;

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: maxUploadMB * 1024 * 1024 },
});

module.exports = upload;
