import React from "react";

export default function Services({ styles, onHover }) {
  const services = [
    "Professional Website Design",
    "Content Structuring & Copywriting",
    "Mobile-First Design",
    "SEO-Friendly Structure",
    "Hosting & Domain Setup",
    "Maintenance Support (Optional)",
  ];

  return (
    <section id="services" style={styles.section}>
      <h2 style={styles.h2}>What We Do</h2>
      <div style={styles.cards}>
        {services.map((s) => (
          <div
            key={s}
            style={styles.card}
            onMouseEnter={(e) => onHover(e, true)}
            onMouseLeave={(e) => onHover(e, false)}
          >
            <h3>{s}</h3>
            <p>Clean, fast, and trust-focused execution.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
