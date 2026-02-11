import React from "react";

const IMAGES = {
  ca: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop",
  lawyer: "https://images.unsplash.com/photo-1618771623063-6c3faa854a61?q=80&w=1740&auto=format&fit=crop",
  gym: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?q=80&w=800&auto=format&fit=crop",
  institute: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=800&auto=format&fit=crop",
  personal: "https://images.pexels.com/photos/8970668/pexels-photo-8970668.jpeg",
};

export default function WhoWeHelp({ styles, onHover }) {
  const items = [
    ["Chartered Accountants (CA Firms)", IMAGES.ca, "Professional CA websites that clearly explain services, build credibility, and attract serious clients."],
    ["Lawyers & Advocates", IMAGES.lawyer, "Lawyer websites that present practice areas clearly and build trust before the first meeting."],
    ["Gyms & Fitness Studios", IMAGES.gym, "Gym websites that showcase programs, trainers, and convert visitors into walk-ins."],
    ["Schools, Colleges & Institutes", IMAGES.institute, "Institute websites that build parent/student trust and clearly present admissions and courses."],
    ["Personal Brands", IMAGES.personal, "Personal brand websites that position you as a credible professional and generate quality enquiries."],
  ];

  return (
    <section id="who" style={styles.section}>
      <h2 style={styles.h2}>Who We Work With</h2>
      <div style={styles.cards}>
        {items.map(([title, img, desc]) => (
          <div
            key={title}
            style={styles.card}
            onMouseEnter={(e) => onHover(e, true)}
            onMouseLeave={(e) => onHover(e, false)}
          >
            <img src={img} alt={title} style={styles.cardImg} />
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
