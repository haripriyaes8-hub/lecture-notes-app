import { useRef, useState } from "react";
import {
  Container, Paper, Typography, Box, Button, LinearProgress, Stack, TextField, IconButton,
} from "@mui/material";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import MicNoneOutlinedIcon from "@mui/icons-material/MicNoneOutlined";
import StopCircleOutlinedIcon from "@mui/icons-material/StopCircleOutlined";
import { useNavigate } from "react-router-dom";
import { lectureService } from "../services/api";
import { useToast } from "../context/ToastContext";

const ACCEPTED_TYPES = [".mp3", ".wav", ".m4a"];

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    const ext = "." + selected.name.split(".").pop().toLowerCase();
    if (!ACCEPTED_TYPES.includes(ext)) {
      showToast("Please upload an mp3, wav, or m4a file", "error");
      return;
    }
    setFile(selected);
    setTitle(selected.name.replace(/\.[^/.]+$/, ""));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/wav" });
        const recordedFile = new File([blob], `recording-${Date.now()}.wav`, { type: "audio/wav" });
        setFile(recordedFile);
        setTitle(recordedFile.name);
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecording(true);
    } catch {
      showToast("Microphone access denied or unavailable", "error");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const handleUpload = async () => {
    if (!file) {
      showToast("Please choose or record an audio file first", "error");
      return;
    }
    const formData = new FormData();
    formData.append("audio", file);
    formData.append("title", title || file.name);

    setUploading(true);
    navigate("/processing", { state: { title } });

    try {
      const { data } = await lectureService.upload(formData, (evt) => {
        setProgress(Math.round((evt.loaded * 100) / evt.total));
      });
      navigate(`/results/${data._id}`, { replace: true });
    } catch (err) {
      showToast(err.response?.data?.message || "Upload failed", "error");
      navigate("/upload", { replace: true });
    } finally {
      setUploading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 0.5 }}>
        Upload a lecture
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Choose an audio file or record directly from your microphone.
      </Typography>

      <Paper sx={{ p: 4 }}>
        <Box
          sx={{
            border: "2px dashed",
            borderColor: "divider",
            borderRadius: 3,
            p: 4,
            textAlign: "center",
            mb: 3,
          }}
        >
          <UploadFileOutlinedIcon sx={{ fontSize: 40, color: "primary.main", mb: 1 }} />
          <Typography sx={{ mb: 2 }}>
            {file ? file.name : "Drag & drop, or choose an mp3 / wav / m4a file"}
          </Typography>
          <Button variant="outlined" component="label">
            Choose File
            <input type="file" hidden accept=".mp3,.wav,.m4a" onChange={handleFileChange} />
          </Button>
        </Box>

        <Stack direction="row" alignItems="center" spacing={2} justifyContent="center" sx={{ mb: 3 }}>
          <Typography variant="body2" color="text.secondary">or</Typography>
        </Stack>

        <Stack alignItems="center" spacing={1} sx={{ mb: 3 }}>
          <IconButton
            onClick={recording ? stopRecording : startRecording}
            sx={{
              bgcolor: recording ? "error.main" : "primary.main",
              color: "white",
              width: 64,
              height: 64,
              "&:hover": { bgcolor: recording ? "error.dark" : "primary.dark" },
            }}
          >
            {recording ? <StopCircleOutlinedIcon fontSize="large" /> : <MicNoneOutlinedIcon fontSize="large" />}
          </IconButton>
          <Typography variant="body2" color="text.secondary">
            {recording ? "Recording... tap to stop" : "Record from microphone"}
          </Typography>
        </Stack>

        <TextField
          fullWidth
          label="Lecture title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{ mb: 3 }}
        />

        {uploading && (
          <Box sx={{ mb: 3 }}>
            <LinearProgress variant="determinate" value={progress} sx={{ borderRadius: 5, height: 8 }} />
            <Typography variant="caption" color="text.secondary">{progress}% uploaded</Typography>
          </Box>
        )}

        <Button fullWidth variant="contained" size="large" onClick={handleUpload} disabled={uploading}>
          Generate Notes
        </Button>
      </Paper>
    </Container>
  );
};

export default UploadPage;
