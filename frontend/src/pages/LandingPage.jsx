import { Box, Container, Typography, Button, Grid, Card, CardContent, Stack, Fade } from "@mui/material";
import MicNoneOutlinedIcon from "@mui/icons-material/MicNoneOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import StyleOutlinedIcon from "@mui/icons-material/StyleOutlined";
import { Link } from "react-router-dom";

const features = [
  {
    icon: <MicNoneOutlinedIcon fontSize="large" />,
    title: "Record or Upload",
    text: "Capture a lecture live from your mic, or upload an mp3, wav, or m4a file you already have.",
  },
  {
    icon: <AutoAwesomeOutlinedIcon fontSize="large" />,
    title: "AI Transcription",
    text: "Speech-to-text AI turns the audio into an accurate, readable transcript in minutes.",
  },
  {
    icon: <QuizOutlinedIcon fontSize="large" />,
    title: "Instant Quizzes",
    text: "GPT generates multiple-choice questions so you can test yourself right after class.",
  },
  {
    icon: <StyleOutlinedIcon fontSize="large" />,
    title: "Flashcards & Notes",
    text: "Organized study notes and flashcards are ready to review, copy, or download.",
  },
];

const steps = [
  { step: "01", title: "Upload your lecture", text: "Drop in an audio file or record straight from your browser." },
  { step: "02", title: "AI does the work", text: "Whisper transcribes it, then GPT writes your notes, quiz, and flashcards." },
  { step: "03", title: "Study smarter", text: "Review everything in one place, copy it, or download it for later." },
];

const LandingPage = () => {
  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
          color: "white",
          py: { xs: 10, md: 14 },
        }}
      >
        <Container maxWidth="md">
          <Fade in timeout={700}>
            <Box textAlign="center">
              <Typography variant="h2" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: "2.2rem", md: "3rem" } }}>
                Turn every lecture into notes you'll actually use
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 4, fontWeight: 400 }}>
                Record or upload your lecture audio and let AI generate a transcript, summary,
                study notes, quiz, and flashcards — automatically.
              </Typography>
              <Button
                component={Link}
                to="/register"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "white",
                  color: "primary.main",
                  px: 4,
                  py: 1.5,
                  "&:hover": { bgcolor: "#F8FAFC", transform: "scale(1.05)" },
                }}
              >
                Get Started Free
              </Button>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Features */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography variant="h4" textAlign="center" sx={{ mb: 1, fontWeight: 700 }}>
          Everything you need after class
        </Typography>
        <Typography textAlign="center" color="text.secondary" sx={{ mb: 6 }}>
          One upload, four study tools.
        </Typography>
        <Grid container spacing={3}>
          {features.map((f) => (
            <Grid item xs={12} sm={6} md={3} key={f.title}>
              <Card
                sx={{
                  height: "100%",
                  p: 2,
                  textAlign: "center",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": { transform: "translateY(-6px)", boxShadow: "0 12px 30px rgba(79,70,229,0.15)" },
                }}
              >
                <CardContent>
                  <Box sx={{ color: "primary.main", mb: 1.5 }}>{f.icon}</Box>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {f.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {f.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* How it works */}
      <Box sx={{ bgcolor: "background.paper", py: 10 }}>
        <Container maxWidth="md">
          <Typography variant="h4" textAlign="center" sx={{ mb: 6, fontWeight: 700 }}>
            How it works
          </Typography>
          <Stack spacing={4}>
            {steps.map((s) => (
              <Stack key={s.step} direction="row" spacing={3} alignItems="flex-start">
                <Typography
                  variant="h4"
                  sx={{ color: "info.main", fontWeight: 700, minWidth: 60 }}
                >
                  {s.step}
                </Typography>
                <Box>
                  <Typography variant="h6">{s.title}</Typography>
                  <Typography color="text.secondary">{s.text}</Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* CTA */}
      <Container maxWidth="md" sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Ready to stop missing lecture details?
        </Typography>
        <Button component={Link} to="/register" variant="contained" size="large" sx={{ px: 4, py: 1.5 }}>
          Create Your Free Account
        </Button>
      </Container>

      {/* Footer */}
      <Box sx={{ borderTop: "1px solid rgba(0,0,0,0.08)", py: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" textAlign="center">
            © {new Date().getFullYear()} LectureNotes. Built for students, by students.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;
