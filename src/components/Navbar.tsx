"use client";

import React, { useState, useEffect, useRef } from "react";
import Logo from "./Logo";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show near the very top of the page
      if (currentScrollY < 20) {
        setHidden(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Scrolling down (page moves down) -> hide top bar
      if (currentScrollY > lastScrollY.current + 5) {
        setHidden(true);
      } 
      // Scrolling up (page moves back towards top) -> show top bar
      else if (currentScrollY < lastScrollY.current - 5) {
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${hidden ? styles.hidden : ""}`}>
      <div className={styles.container}>
        <a href="/" className={styles.logoLink} aria-label="Sonerity Home">
          <Logo height={30} className={styles.logoSvg} />
        </a>
      </div>
    </header>
  );
}
