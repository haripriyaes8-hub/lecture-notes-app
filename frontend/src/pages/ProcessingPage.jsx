import { useEffect, useState } from "react";
import { Container, Box, Typography, LinearProgress, Stack, Fade } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import { useLocation } from "react-router-dom";

const steps = [
  "Uploading audio",
  "Converting speech to text",
  "Generating study notes",
  "Generating quiz questions",
  "Generating flashcards",
];

// This page is purely a visual holding pattern shown while the real
// upload + AI request (kicked off from UploadPage) is in flight.
// It cycles through the pipeline steps until the app navigates away
// on success, or back to /upload on failure.
const ProcessingPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const location = useLocation();
  const title = location.state?.title;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <Container maxWidth="sm" sx={{ py: 10, textAlign: "center" }}>
      <Fade in timeout={500}>
        <Box>
          <Box
            sx={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              mx: "auto",
              mb: 3,
              background: "linear-gradient(135deg, #4F46E5, #06B6D4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "pulse 1.6s ease-in-out infinite",
              "@keyframes pulse": {
                "0%": { transform: "scale(1)", opacity: 1 },
                "50%": { transform: "scale(1.08)", opacity: 0.85 },
                "100%": { transform: "scale(1)", opacity: 1 },
              },
            }}
          />
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Working on {title || "your lecture"}...
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
            This usually takes a minute or two, depending on the lecture length.
          </Typography>

          <Stack spacing={2} alignItems="flex-start" sx={{ maxWidth: 320, mx: "auto" }}>
            {steps.map((step, i) => (
              <Stack key={step} direction="row" spacing={1.5} alignItems="center">
                {i < activeStep ? (
                  <CheckCircleIcon color="success" fontSize="small" />
                ) : i === activeStep ? (
                  <Box sx={{ width: 20 }}>
                    <LinearProgress sx={{ borderRadius: 5, height: 6 }} />
                  </Box>
                ) : (
                  <RadioButtonUncheckedIcon color="disabled" fontSize="small" />
                )}
                <Typography color={i <= activeStep ? "text.primary" : "text.disabled"}>
                  {step}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Fade>
    </Container>
  );
};

export default ProcessingPage;
