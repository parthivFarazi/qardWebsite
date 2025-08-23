import React from "react";
import styles from "./SignupFormSection.module.css";

export default function SignupFormSection() {
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSfmH3M82vxcMmYMHuU9hYwKKrmox2mtmiIgYqDE0OrCtv1lxg/viewform?embedded=true";

  return (
    <section id="waitlist" className={styles["signup-section-bg"]}>
      <div className={styles["signup-form-container"]}>
        <h2 className={styles["signup-title"]}>Sign up for the waitlist</h2>
        <div style={{ width: "100%" }}>
          <iframe
            src={formUrl}
            width="100%"
            height="840"
            loading="lazy"
            style={{
              background: "transparent",
              border: 0,
              borderRadius: "12px",
            }}
          >
            Loading…
          </iframe>
        </div>
      </div>
    </section>
  );
}
