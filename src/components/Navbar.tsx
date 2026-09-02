import React from "react";
import Logo from "./Logo";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <a href="/" className={styles.logoLink} aria-label="Sonerity Home">
          <Logo height={30} />
        </a>
      </div>
    </header>
  );
}
