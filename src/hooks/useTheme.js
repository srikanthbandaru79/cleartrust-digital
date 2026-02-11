import { useEffect, useState } from "react";

export const THEMES = {
  light: {
    pageBg: "#D5E4F1",
    text: "#0C1326",
    navBg: "#D5E4F1",
    border: "#cbd5e1",
    link: "#0C1326",
    muted: "#334155",
    sectionAlt: "#edf4fb",
    cardBg: "#ffffff",
    primary: "#0C1326",
    secondaryBg: "#ffffff",
    secondaryText: "#0C1326",
heroOverlay:
  "linear-gradient(180deg, rgba(213,228,241,.95) 0%, rgba(213,228,241,.75) 50%, rgba(213,228,241,.6) 100%)",


  },
  dark: {
    pageBg: "#020617",
    text: "#D5E4F1",
    navBg: "#0C1326",
    border: "#1f2933",
    link: "#D5E4F1",
    muted: "#9fb3c8",
    sectionAlt: "#0a1022",
    cardBg: "#020617",
    primary: "#D5E4F1",
    secondaryBg: "#0C1326",
    secondaryText: "#D5E4F1",
     heroOverlay:"linear-gradient(180deg, rgba(2,6,23,.85) 0%, rgba(2,6,23,.55) 50%, rgba(2,6,23,.35) 100%)",
  },
};

export default function useTheme(defaultTheme = "dark") {
  const [themeName, setThemeName] = useState(() => localStorage.getItem("theme") || defaultTheme);

  useEffect(() => {
    localStorage.setItem("theme", themeName);
  }, [themeName]);

  const toggleTheme = () => setThemeName((t) => (t === "dark" ? "light" : "dark"));

  return { themeName, palette: THEMES[themeName], toggleTheme };
}
