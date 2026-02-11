import { useMemo } from "react";

export default function useStyles(palette) {
  return useMemo(
    () => ({
      /* Page */
      page: {
        fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
        minHeight: "100vh",
        background: palette.pageBg,
        color: palette.text,
      },

      /* Navbar */
      nav: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 6%",
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: palette.navBg,
        borderBottom: `1px solid ${palette.border}`,
        backdropFilter: "saturate(1.2) blur(6px)",
      },
      logoWrap: { display: "flex", alignItems: "center", gap: 10, fontWeight: 700 },
      logoImg: { width: 28, height: 28, objectFit: "contain" },

      navLinks: { display: "flex", gap: 12, alignItems: "center" },
      link: { textDecoration: "none", color: palette.link, fontWeight: 500 },
      cta: {
        textDecoration: "none",
        padding: "8px 12px",
        borderRadius: 8,
        fontWeight: 700,
        background: palette.primary,
        color: palette.pageBg,
      },
      themeBtn: {
        background: "transparent",
        border: `1px solid ${palette.border}`,
        borderRadius: 8,
        padding: "6px 8px",
        cursor: "pointer",
        color: palette.text,
      },
      hamburger: {
        fontSize: 22,
        background: "transparent",
        border: `1px solid ${palette.border}`,
        borderRadius: 8,
        padding: "6px 10px",
        cursor: "pointer",
        color: palette.text,
      },

      mobileMenu: {
        position: "absolute",
        top: 58,
        left: "6%",
        right: "6%",
        background: palette.cardBg,
        border: `1px solid ${palette.border}`,
        borderRadius: 12,
        padding: 14,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        zIndex: 30,
        boxShadow: "0 12px 28px rgba(0,0,0,0.15)",
      },
      mobileLink: {
        textDecoration: "none",
        color: palette.link,
        padding: "10px 12px",
        borderRadius: 8,
        fontSize: 16,
      },
      mobileCTA: {
        textDecoration: "none",
        padding: "10px 14px",
        borderRadius: 10,
        fontWeight: 700,
        textAlign: "center",
        background: palette.primary,
        color: palette.pageBg,
      },

      /* Hero */
      hero: {
        padding: "clamp(72px, 12vw, 110px) 6% clamp(56px, 10vw, 90px)",
        textAlign: "center",
        backgroundSize: "cover",
        backgroundPosition: "center",
      },
      h1: {
        fontSize: "clamp(28px, 6vw, 42px)",
        marginBottom: 16,
        lineHeight: 1.2,
        letterSpacing: "-0.02em",
      },
      p: {
        fontSize: "clamp(15px, 3.8vw, 18px)",
        maxWidth: 900,
        margin: "0 auto 24px",
        color: palette.muted,
      },
      heroBtns: { display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" },
      primaryBtn: {
        padding: "12px 20px",
        borderRadius: 10,
        textDecoration: "none",
        fontWeight: 800,
        background: palette.primary,
        color: palette.pageBg,
        transition: "transform 120ms ease, box-shadow 120ms ease",
      },
      secondaryBtn: {
        padding: "12px 20px",
        borderRadius: 10,
        textDecoration: "none",
        fontWeight: 700,
        background: palette.secondaryBg,
        color: palette.secondaryText,
        border: `1px solid ${palette.border}`,
        transition: "transform 120ms ease, box-shadow 120ms ease",
      },

      /* Sections */
      section: { padding: "clamp(48px, 8vw, 80px) 6%" },
      sectionAlt: { padding: "clamp(48px, 8vw, 80px) 6%", background: palette.sectionAlt , cursor: "pointer"},
      h2: { fontSize: "clamp(22px, 5vw, 34px)", marginBottom: 24, letterSpacing: "-0.01em" },

      cards: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16,
      },
      card: {
        border: `1px solid ${palette.border}`,
        padding: 16,
        borderRadius: 14,
        background: palette.cardBg,
        boxShadow: "0 8px 24px rgba(12, 19, 38, 0.06)",
        transition: "transform 200ms ease, box-shadow 200ms ease",
        cursor: "pointer",
      },
      cardImg: {
        width: "100%",
        height: 140,
        objectFit: "cover",
        borderRadius: 10,
        marginBottom: 10,
      },

      grid2: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 16,
      },
      panel: {
        border: `1px solid ${palette.border}`,
        padding: 16,
        borderRadius: 12,
        background: palette.cardBg,
        transition: "transform 200ms ease, box-shadow 200ms ease",
      },

      steps: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 12,
      },
      step: {
        border: `1px solid ${palette.border}`,
        padding: 14,
        borderRadius: 12,
        display: "flex",
        gap: 10,
        alignItems: "center",
        background: palette.cardBg,
      },
      stepNo: {
        borderRadius: 999,
        width: 28,
        height: 28,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 800,
        background: palette.primary,
        color: palette.pageBg,
      },

      list: { lineHeight: 1.7, paddingLeft: 18 },

      contactBox: {
        border: `1px solid ${palette.border}`,
        padding: 20,
        borderRadius: 12,
        maxWidth: 520,
        background: palette.cardBg,
      },

      tagline: { marginTop: 12, fontStyle: "italic" },

      footer: {
        textAlign: "center",
        padding: 24,
        borderTop: `1px solid ${palette.border}`,
        color: palette.muted,
      },

buttonCenter: {
    marginTop:"10px",
  display: "flex",
 
},


    }),
    [palette]
  );
}
