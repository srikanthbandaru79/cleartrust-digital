import React from "react";
import logoDark from "../assets/logo_dark.png";
import logoLight from "../assets/logo_light.png";

export default function Navbar({ styles, themeName, toggleTheme, isMobile, menuOpen, setMenuOpen }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.logoWrap}>
        <img
          src={themeName === "dark" ? logoDark : logoLight}
          alt="ClearTrust Digital logo"
          style={styles.logoImg}
        />
        <span>ClearTrust Digital</span>
      </div>

      {isMobile ? (
        <button onClick={() => setMenuOpen(v => !v)} style={styles.hamburger}>☰</button>
      ) : (
        <div style={styles.navLinks}>
          <a href="#who" style={styles.link}>Who We Help</a>
          <a href="#services" style={styles.link}>Services</a>
          <a href="#process" style={styles.link}>Process</a>
          <a href="#contact" style={styles.cta}>Contact</a>
          <button onClick={toggleTheme} style={styles.themeBtn}>
            {themeName === "dark" ? "🌙" : "☀️"}
          </button>
        </div>
      )}

      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          <a href="#who" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Who We Help</a>
          <a href="#services" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#process" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Process</a>
          <a href="#contact" style={styles.mobileCTA} onClick={() => setMenuOpen(false)}>Contact</a>
          <button onClick={() => { toggleTheme(); setMenuOpen(false); }} style={styles.themeBtn}>
            {themeName === "dark" ? "🌙" : "☀️"} Theme
          </button>
        </div>
      )}
    </nav>
  );
}
