import React from "react";
import Logo from "./Logo";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.logoWrapper}>
          <a href="/" className={styles.logoLink} aria-label="Sonerity Home">
            <Logo theme="dark" height={26} />
          </a>
        </div>

        <div className={styles.contactWrapper}>
          <span className={styles.contactText}>For more info, email us at:</span>{" "}
          <a href="mailto:info@sonerity.com" className={styles.emailLink}>
            info@sonerity.com
          </a>
        </div>

        <div className={styles.copyrightWrapper}>
          <span className={styles.copyrightText}>
            © 2026 Sonerity. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
