import React from "react";

export default function BeforeAfter({ styles, onHover }) {
  return (
    <section style={styles.sectionAlt}>
      <h2 style={styles.h2}>Your Online Presence: Before vs After</h2>
      <div style={styles.grid2}>
        {["Before", "After ClearTrust Digital"].map((title, idx) => (
          <div
            key={title}
            style={styles.panel}
            onMouseEnter={(e) => onHover(e, true)}
            onMouseLeave={(e) => onHover(e, false)}
          >
            <h3>{title}</h3>
            <ul style={styles.list}>
              {idx === 0 ? (
                <>
                  <li>Only social media or outdated website</li>
                  <li>Services not clearly explained</li>
                  <li>Weak first impression</li>
                  <li>No trust signals</li>
                  <li>Not mobile-friendly</li>
                  <li>No clear Call/WhatsApp</li>
                </>
              ) : (
                <>
                  <li>Clean, professional website</li>
                  <li>Clear services and profile</li>
                  <li>Strong first impression</li>
                  <li>Trust-building sections</li>
                  <li>Mobile-first & fast</li>
                  <li>Clear Call/WhatsApp</li>
                </>
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
