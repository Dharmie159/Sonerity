import React from "react";
import styles from "./Features.module.css";

interface FeatureCardData {
  title: string;
  description: React.ReactNode;
}

const features: FeatureCardData[] = [
  {
    title: "Analyse",
    description: (
      <>
        Automatically compute key audio quality metrics (
        <strong>SNR, noise floor, speech levels, and more</strong>) and detect
        duplicate files in the background.
      </>
    ),
  },
  {
    title: "Identify",
    description:
      "Surface recordings that violate quality thresholds or require attention without listening to every file blindly.",
  },
  {
    title: "Review",
    description:
      "Listen to recordings, evaluate noise, assign verdicts, and log notes with fast keyboard shortcuts and instant autosave.",
  },
  {
    title: "Manage",
    description:
      "Keep your entire dataset QA organised in one local place, from spreadsheet ingestion to structured Excel exports.",
  },
];

export default function Features() {
  return (
    <section className={styles.featuresSection} aria-labelledby="features-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="features-heading" className={styles.heading}>
            Make Audio QA Less Manual
          </h2>
          <p className={styles.subheading}>
            Sonerity brings the parts of audio quality assurance that can be
            automated into the same workflow where your team reviews the
            recordings that still need human judgement.
          </p>
        </div>

        <div className={styles.cardsWrapper}>
          <div className={styles.cardsGrid} role="region" aria-label="Feature cards">
            {features.map((feature) => (
              <div key={feature.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
