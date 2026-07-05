import { createContext, useContext, useMemo, useState } from "react";

const ColorModeContext = createContext(null);

// Simple light/dark toggle, persisted across sessions.
export const ColorModeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => localStorage.getItem("colorMode") || "light");

  const toggleColorMode = () => {
    setMode((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("colorMode", next);
      return next;
    });
  };

  const value = useMemo(() => ({ mode, toggleColorMode }), [mode]);

  return <ColorModeContext.Provider value={value}>{children}</ColorModeContext.Provider>;
};

export const useColorMode = () => useContext(ColorModeContext);
