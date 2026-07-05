import { useEffect, useState } from "react";
import {
  Container, Typography, Tabs, Tab, Box, Paper, Button, Stack, CircularProgress, Chip,
} from "@mui/material";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import { useParams } from "react-router-dom";
import { lectureService } from "../services/api";
import { useToast } from "../context/ToastContext";

const TABS = [
  { key: "transcript", label: "Transcript" },
  { key: "summary", label: "Summary" },
  { key: "notes", label: "Study Notes" },
  { key: "quiz", label: "Quiz" },
  { key: "flashcards", label: "Flashcards" },
];

const ResultsPage = () => {
  const { id } = useParams();
  const { showToast } = useToast();
  const [lecture, setLecture] = useState(null);
  const [tab, setTab] = useState("transcript");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await lectureService.getById(id);
        setLecture(data);
      } catch {
        showToast("Could not load lecture results", "error");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text || "");
    showToast("Copied to clipboard");
  };

  const handleDownload = (text, filename) => {
    const blob = new Blob([text || ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyAll = () => {
    const all = TABS.map((t) => `--- ${t.label} ---\n${lecture[t.key]}`).join("\n\n");
    handleCopy(all);
  };

  if (loading) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!lecture) return null;

  const activeContent = lecture[tab];

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" spacing={1} sx={{ mb: 1 }}>
        <Typography variant="h4" fontWeight={700}>{lecture.title}</Typography>
        <Chip
          label={lecture.status}
          color={lecture.status === "completed" ? "success" : lecture.status === "failed" ? "error" : "warning"}
          sx={{ textTransform: "capitalize" }}
        />
      </Stack>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Uploaded {new Date(lecture.uploadedAt).toLocaleString()}
      </Typography>

      {lecture.status === "failed" && (
        <Paper sx={{ p: 3, mb: 3, bgcolor: "#FEF2F2" }}>
          <Typography color="error.main">
            Something went wrong while generating this lecture's notes: {lecture.errorMessage}
          </Typography>
        </Paper>
      )}

      <Button variant="outlined" size="small" onClick={handleCopyAll} sx={{ mb: 2 }} startIcon={<ContentCopyOutlinedIcon />}>
        Copy All Notes
      </Button>

      <Paper>
        <Tabs
          value={tab}
          onChange={(e, v) => setTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ borderBottom: "1px solid", borderColor: "divider", px: 1 }}
        >
          {TABS.map((t) => (
            <Tab key={t.key} value={t.key} label={t.label} />
          ))}
        </Tabs>

        <Box sx={{ p: 3 }}>
          <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ mb: 2 }}>
            <Button size="small" startIcon={<ContentCopyOutlinedIcon />} onClick={() => handleCopy(activeContent)}>
              Copy
            </Button>
            <Button
              size="small"
              startIcon={<DownloadOutlinedIcon />}
              onClick={() => handleDownload(activeContent, `${tab}-${lecture.title}.txt`)}
            >
              Download
            </Button>
          </Stack>
          <Typography sx={{ whiteSpace: "pre-wrap" }}>
            {activeContent || "No content available yet."}
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default ResultsPage;
