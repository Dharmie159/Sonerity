"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Features.module.css";

const CARDS = [
  {
    id: "analyze",
    src: "/card-1-analyze.svg",
    title: "Analyse",
    alt: "01 Analyse — Automatically compute key audio quality metrics and detect duplicate files in the background",
  },
  {
    id: "identify",
    src: "/card-2-identify.svg",
    title: "Identify",
    alt: "02 Identify — Surface recordings that violate quality thresholds or require attention without listening to every file blindly",
  },
  {
    id: "review",
    src: "/card-3-review.svg",
    title: "Review",
    alt: "03 Review — Listen to recordings, evaluate noise, assign verdicts, and log notes with fast keyboard shortcuts",
  },
  {
    id: "manage",
    src: "/card-4-manage.svg",
    title: "Manage",
    alt: "04 Manage — Keep your audio datasets organised, tagged, and export-ready in one place from initial ingestion to model training",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  // Physics animation state
  const isInteractingRef = useRef(false);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartTargetRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const pointerVelocityRef = useRef(0);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const velocityRef = useRef(0);
  const animFrameIdRef = useRef<number | null>(null);

  // Calculate dynamic responsive gap between cards (tight fanned overlap matching reference)
  const getCardGap = useCallback(() => {
    if (typeof window === "undefined") return 335;
    if (window.innerWidth < 640) {
      return Math.min(window.innerWidth * 0.72, 260);
    }
    if (window.innerWidth < 1024) {
      return Math.min(window.innerWidth * 0.30, 300);
    }
    return Math.min(window.innerWidth * 0.23, 335);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const pinEl = pinContainerRef.current;
    if (!pinEl) return;

    // Pin ONLY the wheel stage, and pin when centered in the viewport
    const st = ScrollTrigger.create({
      trigger: pinEl,
      start: "center center",
      end: "+=220%",
      pin: true,
      pinSpacing: true,
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        if (!isInteractingRef.current) {
          // Progress 0.0 to 0.85 maps to cards 0 to 3.
          // Progress 0.85 to 1.0 provides a generous reading pause on Card 4 before continuing
          const cardProgress = Math.min(1, self.progress / 0.85);
          targetRef.current = cardProgress * 3;
        }
      },
    });

    scrollTriggerRef.current = st;

    // 2. Physics Render Loop - True Kelvin Zero circular wheel dynamics
    const render = () => {
      if (isDraggingRef.current) {
        // Direct smooth tracking during drag - eliminates spring oscillation and vibration
        const diff = targetRef.current - currentRef.current;
        currentRef.current += diff * 0.5;
        velocityRef.current = 0;
      } else {
        // Spring physics when released or scroll scrubbing
        const force = targetRef.current - currentRef.current;
        velocityRef.current += force * 0.1;
        velocityRef.current *= 0.75;
        currentRef.current += velocityRef.current;
      }

      const gap = getCardGap();
      const current = currentRef.current;
      const velocity = velocityRef.current;
      const isMobile = window.innerWidth < 640;

      cardsRef.current.forEach((cardEl, index) => {
        if (!cardEl) return;

        const distance = index - current;
        const limited = Math.max(-2.5, Math.min(2.5, distance));
        const abs = Math.abs(limited);

        // Kelvin Zero authentic circular wheel trajectory
        const x = limited * gap;
        const y = isMobile
          ? abs * 16 + abs * abs * 5
          : abs * 36 + abs * abs * 9;
        const maxTilt = isMobile ? 8 : 13;
        // Zero out velocity tilt during active drag to eliminate any vibrating/fluttering
        const tiltVelocity = isDraggingRef.current ? 0 : velocity * (isMobile ? -8 : -14);
        const rotate = limited * maxTilt + tiltVelocity;
        const scale = 1 - abs * 0.035;
        const opacity = Math.max(0, Math.min(1, 1 - Math.max(abs - 1.6, 0) * 0.85));
        const z = 30 - Math.round(abs * 8);

        cardEl.style.setProperty("--x", `${x}px`);
        cardEl.style.setProperty("--y", `${y}px`);
        cardEl.style.setProperty("--rotate", `${rotate}deg`);
        cardEl.style.setProperty("--scale", String(scale));
        cardEl.style.setProperty("--opacity", String(opacity));
        cardEl.style.setProperty("--z", String(z));
      });

      // Synchronize active dot
      const roundedActive = Math.max(0, Math.min(3, Math.round(current)));
      setActiveIndex(roundedActive);

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    animFrameIdRef.current = requestAnimationFrame(render);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      st.kill();
    };
  }, [getCardGap]);

  // Handle clicking pagination dot to smoothly scroll to that card
  const handleDotClick = (index: number) => {
    isInteractingRef.current = true;
    targetRef.current = index;

    const st = scrollTriggerRef.current;
    if (st) {
      const start = st.start;
      const end = st.end;
      const scrollTarget = start + (index / 3) * 0.85 * (end - start);

      window.scrollTo({
        top: scrollTarget,
        behavior: "smooth",
      });
    }

    setTimeout(() => {
      isInteractingRef.current = false;
    }, 500);
  };

  // Pointer / Touch Drag Support
  const handlePointerDown = (e: React.PointerEvent) => {
    // Only drag with primary mouse button or touch
    if (e.button !== 0) return;
    isDraggingRef.current = true;
    isInteractingRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartTargetRef.current = targetRef.current;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    pointerVelocityRef.current = 0;
    if (wheelRef.current) {
      wheelRef.current.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaTotal = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaTotal) > 4) {
      hasDraggedRef.current = true;
    }

    const now = performance.now();
    const dt = Math.max(1, now - lastPointerTimeRef.current);
    const dx = e.clientX - lastPointerXRef.current;
    pointerVelocityRef.current = dx / dt;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;

    const gap = getCardGap();
    const newTarget = dragStartTargetRef.current - deltaTotal / gap;
    targetRef.current = Math.max(0, Math.min(3, newTarget));
  };

  const handlePointerEnd = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (wheelRef.current && wheelRef.current.hasPointerCapture(e.pointerId)) {
      wheelRef.current.releasePointerCapture(e.pointerId);
    }

    // Smooth snap with gentle momentum fling
    const gap = getCardGap();
    const fling = -(pointerVelocityRef.current * 75) / gap;
    const predicted = targetRef.current + fling;
    const snapped = Math.max(0, Math.min(3, Math.round(predicted)));

    // Directly set the target index for clean spring ease without triggering window.scrollTo fight
    targetRef.current = snapped;

    // Silently sync ScrollTrigger position so page scroll reflects the card without native smooth-scroll conflict
    const st = scrollTriggerRef.current;
    if (st && st.isActive) {
      const scrollTarget = st.start + (snapped / 3) * 0.85 * (st.end - st.start);
      st.scroll(scrollTarget);
    }

    setTimeout(() => {
      isInteractingRef.current = false;
    }, 400);
  };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="features"
      aria-label="Why Sonerity - Features Carousel"
    >
      {/* Background Ambient Radial Glow */}
      <div className={styles.ambientGlow} />

      {/* Section Header in Normal Page Flow */}
      <header className={styles.header}>
        <div className={styles.badge}>
          <span>Why Sonerity?</span>
        </div>

        <h2 className={styles.title}>Make Audio QA Less Manual</h2>

        <p className={styles.subtitle}>
          Sonerity automates the parts of audio quality assurance that don’t
          require human judgement, so your team can spend less time checking
          every recording and more time reviewing the ones that actually need
          attention.
        </p>
      </header>

      {/* Interactive Pinned Wheel Stage (Centered Pin) */}
      <div ref={pinContainerRef} className={styles.wheelStage}>
        <div
          ref={wheelRef}
          className={styles.wheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          role="region"
          aria-label="Interactive card carousel"
        >
          {CARDS.map((card, index) => (
            <article
              key={card.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className={styles.card}
              onClick={() => {
                if (hasDraggedRef.current) return;
                if (index !== activeIndex) {
                  handleDotClick(index);
                }
              }}
            >
              <img
                src={card.src}
                alt={card.alt}
                className={styles.cardImage}
                draggable={false}
              />
            </article>
          ))}
        </div>

        {/* Bottom Pagination Pill Navigation */}
        <nav className={styles.controls} aria-label="Feature navigation">
          {CARDS.map((card, index) => (
            <button
              key={card.id}
              type="button"
              className={styles.dot}
              aria-current={index === activeIndex ? "true" : "false"}
              aria-label={`Go to ${card.title}`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </nav>
      </div>
    </section>
  );
}
