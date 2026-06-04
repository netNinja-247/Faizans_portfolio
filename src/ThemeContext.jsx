import { createContext, useContext, useState, useEffect } from "react";

export const themes = {
  purple: {
    name: "Purple",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a78bfa",
    bg1: "#0a0f1e",
    bg2: "#0f172a",
    bg3: "#1a0533",
    text: "#e2e8f0",
    subtext: "#94a3b8",
    gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    gradientBg: "linear-gradient(135deg, rgba(10,15,30,0.82) 0%, rgba(15,23,42,0.82) 40%, rgba(26,5,51,0.82) 100%)",
  },
  ocean: {
    name: "Ocean",
    primary: "#0ea5e9",
    secondary: "#06b6d4",
    accent: "#67e8f9",
    bg1: "#020c1b",
    bg2: "#0a192f",
    bg3: "#0d2137",
    text: "#e2e8f0",
    subtext: "#94a3b8",
    gradient: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
    gradientBg: "linear-gradient(135deg, rgba(2,12,27,0.82) 0%, rgba(10,25,47,0.82) 40%, rgba(13,33,55,0.82) 100%)",
  },
  emerald: {
    name: "Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#6ee7b7",
    bg1: "#021a12",
    bg2: "#042f1e",
    bg3: "#064e3b",
    text: "#e2e8f0",
    subtext: "#94a3b8",
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    gradientBg: "linear-gradient(135deg, rgba(2,26,18,0.82) 0%, rgba(4,47,30,0.82) 40%, rgba(6,78,59,0.82) 100%)",
  },
  sunset: {
    name: "Sunset",
    primary: "#f97316",
    secondary: "#ef4444",
    accent: "#fbbf24",
    bg1: "#1a0a00",
    bg2: "#1c0f0a",
    bg3: "#2d1200",
    text: "#e2e8f0",
    subtext: "#94a3b8",
    gradient: "linear-gradient(135deg, #f97316, #ef4444)",
    gradientBg: "linear-gradient(135deg, rgba(26,10,0,0.82) 0%, rgba(28,15,10,0.82) 40%, rgba(45,18,0,0.82) 100%)",
  },
  grey: {
    name: "Grey",
    primary: "#94a3b8",
    secondary: "#64748b",
    accent: "#cbd5e1",
    bg1: "#0a0a0a",
    bg2: "#111111",
    bg3: "#1a1a1a",
    text: "#e2e8f0",
    subtext: "#94a3b8",
    gradient: "linear-gradient(135deg, #94a3b8, #64748b)",
    gradientBg: "linear-gradient(135deg, rgba(10,10,10,0.82) 0%, rgba(17,17,17,0.82) 40%, rgba(26,26,26,0.82) 100%)",
  },
  rose: {
    name: "Rose",
    primary: "#f43f5e",
    secondary: "#e11d48",
    accent: "#fb7185",
    bg1: "#0f0208",
    bg2: "#1a0510",
    bg3: "#2d0a1a",
    text: "#e2e8f0",
    subtext: "#94a3b8",
    gradient: "linear-gradient(135deg, #f43f5e, #e11d48)",
    gradientBg: "linear-gradient(135deg, rgba(15,2,8,0.82) 0%, rgba(26,5,16,0.82) 40%, rgba(45,10,26,0.82) 100%)",
  },
  amber: {
    name: "Amber",
    primary: "#f59e0b",
    secondary: "#d97706",
    accent: "#fcd34d",
    bg1: "#0c0800",
    bg2: "#1a1000",
    bg3: "#2d1c00",
    text: "#e2e8f0",
    subtext: "#94a3b8",
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    gradientBg: "linear-gradient(135deg, rgba(12,8,0,0.82) 0%, rgba(26,16,0,0.82) 40%, rgba(45,28,0,0.82) 100%)",
  },
  light: {
    name: "Light",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#4f46e5",
    bg1: "#f8fafc",
    bg2: "#f1f5f9",
    bg3: "#e2e8f0",
    text: "#0f172a",
    subtext: "#334155",
    gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    gradientBg: "linear-gradient(135deg, rgba(248,250,252,0.95) 0%, rgba(241,245,249,0.95) 40%, rgba(226,232,240,0.95) 100%)",
    glass: "rgba(255,255,255,0.55)",
  },
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (!saved || !themes[saved]) {
      localStorage.setItem("theme", "light");
      return "light";
    }
    return saved;
  });
  const theme = themes[themeName] ?? themes["purple"];

  useEffect(() => {
    localStorage.setItem("theme", themeName);
    const r = document.documentElement.style;
    r.setProperty("--color-primary", theme.primary);
    r.setProperty("--color-secondary", theme.secondary);
    r.setProperty("--color-accent", theme.accent);
    r.setProperty("--color-bg1", theme.bg1);
    r.setProperty("--color-bg2", theme.bg2);
    r.setProperty("--color-bg3", theme.bg3);
    r.setProperty("--gradient", theme.gradient);
    r.setProperty("--gradient-bg", theme.gradientBg);
    document.body.style.backgroundColor = theme.bg1;
    document.body.style.color = theme.text;
  }, [themeName, theme]);

  return (
    <ThemeContext.Provider value={{ theme, themeName, setThemeName, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
