"use client";

import React from "react";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const waitlistEl = document.getElementById("waitlist");
    if (waitlistEl) {
      waitlistEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const input = waitlistEl.querySelector<HTMLInputElement>("input[type='email']");
        input?.focus({ preventScroll: true });
      }, 700);
    }
  };

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroCanvas}>
        <div className={styles.contentContainer}>
          <h1 className={`${styles.headline} ${styles.animateHeadline}`}>
            Process Large-Scale
            <br className={styles.desktopBr} />
            {" "}Audio Datasets Faster
          </h1>

          <p className={`${styles.subheadline} ${styles.animateSubheadline}`}>
            Sonerity brings automated audio quality analysis and human review into
            one workflow, helping teams QA thousands of recordings with less manual
            work
          </p>

          <div className={`${styles.ctaWrapper} ${styles.animateCta}`}>
            <a
              href="#waitlist"
              onClick={handleScrollToWaitlist}
              className={styles.ctaButton}
              aria-label="Join the waitlist"
            >
              <span>Join the waitlist</span>
              <svg
                className={styles.arrowIcon}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M5 12H19M19 12L13 6M19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className={`${styles.cropFrameOuter} ${styles.animateImage}`}>
            <div className={styles.cropFrameInner}>
              <div className={styles.cropViewport}>
                <Image
                  src="/hero-screenshot.png"
                  alt="Sonerity audio QA dashboard showing audio recordings dataset, SNR metrics, playback controls, and quality verdict options"
                  width={1148}
                  height={646}
                  priority
                  className={styles.croppedImage}
                  sizes="(max-width: 768px) 94vw, (max-width: 1200px) 90vw, 1080px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
