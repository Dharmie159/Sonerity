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
  const dragStartYRef = useRef(0);
  const dragStartTargetRef = useRef(0);
  const gestureLockedRef = useRef<"horizontal" | "vertical" | null>(null);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const pointerVelocityRef = useRef(0);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const velocityRef = useRef(0);
  const animFrameIdRef = useRef<number | null>(null);

  // Calculate dynamic responsive gap between cards (proportional to 5% enlarged cards)
  const getCardGap = useCallback(() => {
    if (typeof window === "undefined") return 350;
    if (window.innerWidth < 640) {
      return Math.min(window.innerWidth * 0.74, 275);
    }
    if (window.innerWidth < 1024) {
      return Math.min(window.innerWidth * 0.31, 315);
    }
    return Math.min(window.innerWidth * 0.24, 350);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Prevent mobile URL bar expand/collapse from triggering jarring resize recalculations
    ScrollTrigger.config({ ignoreMobileResize: true });

    const pinEl = pinContainerRef.current;
    if (!pinEl) return;

    // Pin the wheel stage on both desktop and mobile, driven by vertical page scroll
    // Mobile: "top 10%" — pins after the header has naturally scrolled mostly off,
    // with anticipatePin smoothing the pin/unpin transition to eliminate jumps.
    // Desktop: "center center" for the established centered feel.
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const st = ScrollTrigger.create({
      trigger: pinEl,
      start: isMobile ? "top 10%" : "center center",
      end: isMobile ? "+=160%" : "+=220%",
      pin: true,
      pinSpacing: true,
      scrub: isMobile ? 0.3 : 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        if (!isInteractingRef.current) {
          const cardProgress = Math.min(1, self.progress / 0.85);
          targetRef.current = cardProgress * 3;
        }
      },
    });

    scrollTriggerRef.current = st;

    // 3. Physics Render Loop - True Kelvin Zero circular wheel dynamics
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
      scrollTriggerRef.current = null;
    };
  }, [getCardGap]);

  // Handle clicking pagination dot to smoothly scroll to that card
  const handleDotClick = (index: number) => {
    isInteractingRef.current = true;
    targetRef.current = index;

    const st = scrollTriggerRef.current;
    if (st) {
      const progressFraction = index === 3 ? 0.88 : (index / 3) * 0.85;
      const scrollTarget = st.start + progressFraction * (st.end - st.start);

      window.scrollTo({
        top: scrollTarget,
        behavior: "smooth",
      });
    }

    setTimeout(() => {
      isInteractingRef.current = false;
    }, 600);
  };

  // Pointer / Touch Drag Support with Intentional Gesture Discrimination
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    dragStartTargetRef.current = targetRef.current;
    isDraggingRef.current = false;
    isInteractingRef.current = true;
    hasDraggedRef.current = false;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    pointerVelocityRef.current = 0;
    gestureLockedRef.current = null;

    // For mouse interactions on desktop, lock horizontal immediately
    if (e.pointerType === "mouse") {
      isDraggingRef.current = true;
      gestureLockedRef.current = "horizontal";
      if (wheelRef.current) {
        try {
          wheelRef.current.setPointerCapture(e.pointerId);
        } catch {}
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isInteractingRef.current) return;

    const deltaX = e.clientX - dragStartXRef.current;
    const deltaY = e.clientY - dragStartYRef.current;
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    // Discriminate gesture before committing
    if (!gestureLockedRef.current) {
      if (absX < 6 && absY < 6) return; // Ignore slight micro-jitters

      if (absY >= absX) {
        // User intended to scroll vertically! Yield cleanly to native page scroll
        gestureLockedRef.current = "vertical";
        isInteractingRef.current = false;
        isDraggingRef.current = false;
        return;
      } else {
        // User intended to swipe cards horizontally!
        gestureLockedRef.current = "horizontal";
        isDraggingRef.current = true;
        if (wheelRef.current) {
          try {
            wheelRef.current.setPointerCapture(e.pointerId);
          } catch {}
        }
      }
    }

    if (gestureLockedRef.current === "horizontal" && isDraggingRef.current) {
      if (absX > 6) {
        hasDraggedRef.current = true;
      }

      const now = performance.now();
      const dt = Math.max(1, now - lastPointerTimeRef.current);
      const dx = e.clientX - lastPointerXRef.current;
      pointerVelocityRef.current = dx / dt;
      lastPointerXRef.current = e.clientX;
      lastPointerTimeRef.current = now;

      const gap = getCardGap();
      const newTarget = dragStartTargetRef.current - deltaX / gap;
      targetRef.current = Math.max(0, Math.min(3, newTarget));
    }
  };

  const handlePointerEnd = (e: React.PointerEvent) => {
    if (!isInteractingRef.current && !isDraggingRef.current) return;

    if (wheelRef.current) {
      try {
        if (wheelRef.current.hasPointerCapture(e.pointerId)) {
          wheelRef.current.releasePointerCapture(e.pointerId);
        }
      } catch {}
    }

    if (isDraggingRef.current) {
      isDraggingRef.current = false;

      // Smooth snap with gentle momentum fling
      const gap = getCardGap();
      const fling = -(pointerVelocityRef.current * 75) / gap;
      const predicted = targetRef.current + fling;
      const snapped = Math.max(0, Math.min(3, Math.round(predicted)));

      targetRef.current = snapped;

      // Synchronize window scroll position so continuing to scroll doesn't reset to Card 1
      const st = scrollTriggerRef.current;
      if (st) {
        const progressFraction = snapped === 3 ? 0.88 : (snapped / 3) * 0.85;
        const scrollTarget = st.start + progressFraction * (st.end - st.start);
        window.scrollTo({
          top: scrollTarget,
          behavior: "auto",
        });
      }
    }

    gestureLockedRef.current = null;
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
          <span className={styles.desktopSubtitle}>
            Sonerity automates the parts of audio quality assurance that don’t
            require human judgement, so your team can spend less time checking
            every recording and more time reviewing the ones that actually need
            attention.
          </span>
          <span className={styles.mobileSubtitle}>
            Sonerity automates repetitive audio QA, so your team can focus on
            recordings that need human review.
          </span>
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
