import React from "react";

export default function Footer({ styles }) {
  return (
    <footer style={styles.footer}>
      © {new Date().getFullYear()} ClearTrust Digital — Clarity • Trust • Conversion
    </footer>
  );
}
