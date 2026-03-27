import React from "react";

export default function Contact({ styles }) {
  return (
    <section id="contact" style={styles.section}>

      <div >
      <h2 style={styles.h2}>Let’s Build Your Online Presence</h2>
      <p s>
        If you’re a CA, Lawyer, Gym owner, Institute, or Personal Brand and your website doesn’t
        clearly show your services and credibility, let’s fix that.
      </p>
        <div style={styles.contactBox}>
          <p><strong>Call / WhatsApp:</strong> +91 83094 94317</p>
          <p><strong>Email:</strong> srikanthbandaru79@gmail.com</p>
          <p><strong>Location:</strong> India</p>
        </div>

        <div style={styles.buttonCenter}>
          <a href="https://wa.me/918309494317" style={styles.primaryBtn}>
            WhatsApp Now
          </a>
        </div>
      </div>
    </section>
  );
}
