import React from "react";

export default function Process({ styles }) {
  const steps = [
    "Understand Your Business",
    "Structure Your Content",
    "Design & Build",
    "Launch & Support",
  ];

  return (
    <section id="process" style={styles.sectionAlt}>
      <h2 style={styles.h2}>Our Simple Process</h2>
      <div style={styles.steps}>
        {steps.map((s, i) => (
          <div
            key={s}
            style={styles.step} >
            <span style={styles.stepNo}>{i + 1}</span>
            <p>{s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
