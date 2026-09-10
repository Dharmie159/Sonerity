"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./WaitlistForm.module.css";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const headingReveal = useScrollReveal<HTMLHeadingElement>({ delay: 0 });
  const subheadlineReveal = useScrollReveal<HTMLParagraphElement>({ delay: 120 });
  const formReveal = useScrollReveal<HTMLDivElement>({ delay: 240 });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(
          data.error || "Unable to join the waitlist. Please try again."
        );
      }
    } catch {
      setErrorMessage("An unexpected error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="waitlist" className={styles.waitlistSection}>
      <div className={styles.container}>
        {isSubmitted ? (
          <div className={styles.successWrapper} role="status" aria-live="polite">
            <div className={styles.badgeContainer}>
              <Image
                src="/success-badge.svg"
                alt="Success checkmark badge"
                width={84}
                height={84}
                priority
                className={styles.animatedBadge}
              />
            </div>
            <h2 className={styles.successHeading}>You&apos;re on the list.</h2>
            <p className={styles.successMessage}>
              Thank you for your interest. We&apos;ll be in touch.
            </p>
          </div>
        ) : (
          <div className={styles.formContainer}>
            <h2
              ref={headingReveal.ref}
              className={`${styles.heading} reveal ${headingReveal.isVisible ? "visible" : ""}`}
            >
              Audio QA
              <br />
              Shouldn&apos;t <span className={styles.highlightBlue}>Slow Down</span>
              <br />
              Your Dataset
            </h2>

            <p
              ref={subheadlineReveal.ref}
              className={`${styles.subheadline} reveal ${subheadlineReveal.isVisible ? "visible" : ""}`}
            >
              We are building Sonerity for teams working with speech
              <br className={styles.desktopBr} />
              {" "}and voice data at scale. Join the waitlist to be among
              <br className={styles.desktopBr} />
              {" "}the first to use it
            </p>

            <div
              ref={formReveal.ref}
              className={`${styles.formWrapper} reveal ${formReveal.isVisible ? "visible" : ""}`}
            >
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.inputBar}>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Your email address"
                  required
                  disabled={isSubmitting}
                  className={styles.emailInput}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitButton}
                  aria-label="Join the waitlist"
                >
                  {isSubmitting ? (
                    <span className={styles.spinner} aria-hidden="true" />
                  ) : (
                    <>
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
                    </>
                  )}
                </button>
              </div>

              {errorMessage && (
                <p className={styles.errorMessage} role="alert">
                  {errorMessage}
                </p>
              )}
            </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
