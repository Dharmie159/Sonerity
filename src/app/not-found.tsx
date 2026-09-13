import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#0D0D12",
        color: "#FFFFFF",
        fontFamily: "var(--font-onest), sans-serif",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          fontSize: "64px",
          fontWeight: 700,
          marginBottom: "16px",
          color: "#5789EB",
        }}
      >
        404
      </div>
      <p style={{ fontSize: "18px", color: "#A0A0B0", marginBottom: "24px" }}>
        This page could not be found.
      </p>
      <Link
        href="/"
        style={{
          color: "#FFFFFF",
          backgroundColor: "#20222C",
          padding: "10px 20px",
          borderRadius: "8px",
          textDecoration: "none",
          fontSize: "14px",
          fontWeight: 500,
        }}
      >
        Return Home
      </Link>
    </div>
  );
}
