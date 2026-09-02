"use client";

import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import WaitlistForm from "@/components/WaitlistForm";
import Footer from "@/components/Footer";

export default function WaitlistPage() {
  useEffect(() => {
    // Smoothly scroll to the waitlist section on mount
    const timer = setTimeout(() => {
      const waitlistEl = document.getElementById("waitlist");
      if (waitlistEl) {
        waitlistEl.scrollIntoView({ behavior: "smooth" });
        const input = waitlistEl.querySelector<HTMLInputElement>("input[type='email']");
        if (input) {
          input.focus();
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <WaitlistForm />
      <Footer />
    </main>
  );
}
