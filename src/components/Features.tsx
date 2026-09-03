"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Features.module.css";

const cardData = [
  { id: "card-1", src: "/card-1-analyze.svg", alt: "01 Analyse" },
  { id: "card-2", src: "/card-2-identify.svg", alt: "02 Identify" },
  { id: "card-3", src: "/card-3-review.svg", alt: "03 Review" },
  { id: "card-4", src: "/card-4-manage.svg", alt: "04 Manage" },
];

export default function Features() {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const pinInnerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    if (!pinWrapperRef.current || cards.length === 0) return;

    // 1. Initial 3D State: start below viewport with 60deg tilt
    gsap.set(cards, {
      y: window.innerHeight,
      rotationX: 60,
      transformOrigin: "bottom center",
    });

    // 2. The Pinned Stack Timeline - responsive scroll distance (shorter on mobile)
    const isMobile = window.innerWidth <= 768;
    const scrollDistance = isMobile ? "+=220%" : "+=480%";

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinWrapperRef.current,
        start: "top top",
        end: scrollDistance,
        scrub: 1,
        pin: true,
      },
    });

    // 3. Stacking Math: exactly matching HTML reference
    cards.forEach((card, index) => {
      tl.to(card, { y: 0, rotationX: 0, ease: "none" }, index);
      for (let i = 0; i < index; i++) {
        const depth = index - i;
        const previousCard = cards[i];
        if (!previousCard) continue;
        const previousOverlay = previousCard.querySelector(`.${styles.dimOverlay}`);

        tl.to(
          previousCard,
          { scale: 1 - 0.05 * depth, y: -(36 * depth), ease: "none" },
          index
        );
        if (previousOverlay) {
          tl.to(previousOverlay, { opacity: 0.15 * depth, ease: "none" }, index);
        }
      }
    });

    // 4. Reading pause (duration of 1 beat)
    tl.to({}, { duration: 1 });

    // 5. Parallax Exit: Push down & fade out as waitlist section overtakes
    let exitTween: gsap.core.Tween | undefined;
    const waitlistEl = document.getElementById("waitlist");
    if (waitlistEl && pinInnerRef.current) {
      exitTween = gsap.to(pinInnerRef.current, {
        y: "30vh",
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: waitlistEl,
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });
    }

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(timer);
      tl.kill();
      if (exitTween) exitTween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === pinWrapperRef.current) st.kill();
      });
    };
  }, []);

  return (
    <div className={styles.pinWrapper} ref={pinWrapperRef}>
      <div className={styles.pinInner} ref={pinInnerRef}>
        {/* 2. The Text Behind the Cards - Stays dead center of page with Onest Medium */}
        <div className={styles.centeredText}>
          <h1 className={styles.heading}>
            Make Audio QA
            <br />
            Less Manual
          </h1>
          <p className={styles.subheading}>
            Sonerity brings the parts of audio quality assurance
            <br className={styles.desktopBr} />
            {" "}that can be automated into the same workflow where
            <br className={styles.desktopBr} />
            {" "}your team reviews the recordings that still need
            <br className={styles.desktopBr} />
            {" "}human judgement.
          </p>
        </div>

        {/* 3. The 3D Cards Container in center */}
        <div className={styles.cardsContainer}>
          {cardData.map((item, index) => (
            <div
              key={item.id}
              id={item.id}
              className={styles.card}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
            >
              <div className={styles.dimOverlay} />
              <img
                src={item.src}
                alt={item.alt}
                className={styles.cardSvg}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
