import { createTheme } from "@mui/material/styles";

// Central design tokens, matching the project's visual spec.
export const getAppTheme = (mode = "light") =>
  createTheme({
    palette: {
      mode,
      primary: { main: "#4F46E5" },
      secondary: { main: "#7C3AED" },
      info: { main: "#06B6D4" },
      background: {
        default: mode === "light" ? "#F8FAFC" : "#0F172A",
        paper: mode === "light" ? "#FFFFFF" : "#1E293B",
      },
    },
    typography: {
      fontFamily: "'Inter', 'Poppins', sans-serif",
      h1: { fontFamily: "'Poppins', sans-serif", fontWeight: 700 },
      h2: { fontFamily: "'Poppins', sans-serif", fontWeight: 700 },
      h3: { fontFamily: "'Poppins', sans-serif", fontWeight: 600 },
      h4: { fontFamily: "'Poppins', sans-serif", fontWeight: 600 },
      h5: { fontFamily: "'Poppins', sans-serif", fontWeight: 600 },
      h6: { fontFamily: "'Poppins', sans-serif", fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    shape: { borderRadius: 16 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            transition: "transform 0.15s ease",
            "&:hover": { transform: "scale(1.03)" },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(15, 23, 42, 0.06)",
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backdropFilter: "blur(12px)",
            backgroundColor: "rgba(255, 255, 255, 0.7)",
            boxShadow: "0 1px 0 rgba(15, 23, 42, 0.06)",
          },
        },
      },
    },
  });
