import React from "react";

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
};

export default function Hero({ styles, themeName ,palette}) {
  return (
    <section
      style={{
        ...styles.hero,
       backgroundImage: `${palette.heroOverlay}, url(${IMAGES.hero})`,
      }}
    >
      <h1 style={styles.h1}>Professional Websites for Trust-Based Businesses & Personal Brands</h1>
      <p style={styles.p}>
        We help CAs, Lawyers, Gyms, Institutes & Personal Brands build a clear,
        professional online presence that builds trust and drives confident enquiries.
      </p>
      <div style={styles.heroBtns}>
        <a href="#contact" style={styles.primaryBtn}>Call / WhatsApp</a>
        <a href="#services" style={styles.secondaryBtn}>View Services</a>
      </div>
    </section>
  );
}
