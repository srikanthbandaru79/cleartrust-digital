import React, { useEffect, useState } from "react";
import useIsMobile from "./hooks/useIsMobile";
import useTheme from "./hooks/useTheme";
import useStyles from "./styles/useStyles";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhoWeHelp from "./components/WhoWeHelp";
import BeforeAfter from "./components/BeforeAfter";
import Services from "./components/Services";
import Process from "./components/Process";
import WhyUs from "./components/WhyUs";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { themeName, palette, toggleTheme } = useTheme("dark");
  const styles = useStyles(palette);
  const isMobile = useIsMobile(768);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  const handleHover = (e, enter) => {
    e.currentTarget.style.transform = enter ? "translateY(-4px) scale(1.02)" : "none";
    e.currentTarget.style.boxShadow = enter
      ? "0 12px 28px rgba(12, 19, 38, 0.12)"
      : "0 8px 24px rgba(12, 19, 38, 0.06)";
  };

  return (
    <div style={styles.page}>
      <Navbar
        styles={styles}
        themeName={themeName}
        toggleTheme={toggleTheme}
        isMobile={isMobile}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <Hero styles={styles} themeName={themeName} palette={palette}/>
      <WhoWeHelp styles={styles} onHover={handleHover} />
      <BeforeAfter styles={styles} onHover={handleHover} />
      <Services styles={styles} onHover={handleHover} />
      <Process styles={styles} />
      <WhyUs styles={styles} />
      <Portfolio styles={styles} />
      <Contact styles={styles} />
      <Footer styles={styles} />
    </div>
  );
}
