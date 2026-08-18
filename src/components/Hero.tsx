"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { personal } from "@/data/content";

/* ── Inline SVG icons — no extra library needed ── */
const IconLinkedIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const IconGitHub = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const socialLinks = [
  { href: personal.linkedin, label: "LinkedIn",  Icon: IconLinkedIn },
  { href: personal.github,   label: "GitHub",    Icon: IconGitHub   },
];

const terminalLines = [
  "$ initializing portfolio.system",
  "[ok] loading engineering profile",
  "[ok] verifying build artifacts",
  "aws.eventbridge → handler registered",
  "postgresql://connection established",
  "git push origin main",
  "CI pipeline: passed ✓",
  "deploying cloud-native service...",
  "status: operational",
  "latency: 42ms",
  "typecheck: no errors found",
  "system.design / data / infrastructure",
];

function TerminalBackdrop() {
  const repeatedLines = [...terminalLines, ...terminalLines, ...terminalLines];

  return (
    <div className="terminal-backdrop" aria-hidden="true">
      <div className="terminal-scan" />
      <div className="terminal-column terminal-column--left">
        {repeatedLines.map((line, index) => <span key={`left-${index}`} className={index % 5 === 0 ? "terminal-line--accent" : ""}>{line}</span>)}
      </div>
      <div className="terminal-column terminal-column--right">
        {repeatedLines.map((line, index) => <span key={`right-${index}`} className={index % 4 === 0 ? "terminal-line--accent" : ""}>{line}</span>)}
      </div>
    </div>
  );
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        padding: "0 52px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        position: "relative",
        borderBottom: "1px solid #2A2A30",
      }}
    >
      <TerminalBackdrop />
      {/* Photo circle */}
      <div
        style={{
          width: "clamp(156px, 17vw, 200px)", height: "clamp(156px, 17vw, 200px)",
          borderRadius: "50%",
          overflow: "hidden",
          border: "1px solid #3A3A42",
          marginBottom: "36px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "scale(1)" : "scale(0.92)",
          transition: "opacity 0.9s ease 0.1s, transform 0.9s ease 0.1s",
          flexShrink: 0,
          background: "#151518",
        }}
      >
        <Image
          src={personal.photo}
          alt={personal.name}
          width={400}
          height={400}
          priority
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            if (t.parentElement) {
              t.parentElement.style.display = "flex";
              t.parentElement.style.alignItems = "center";
              t.parentElement.style.justifyContent = "center";
              t.parentElement.innerHTML = `<span style="font-family:Arial,sans-serif;font-size:42px;color:#FF4F9A;font-weight:700">${personal.initials}</span>`;
            }
          }}
        />
      </div>

      {/* Name */}
      <h1
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(44px, 6vw, 80px)",
          fontWeight: 500,
          letterSpacing: "0.04em",
          lineHeight: 1.08,
          color: "#F7F7F8",
          marginBottom: "18px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 1s ease 0.25s, transform 1s ease 0.25s",
        }}
      >
        {personal.name}
      </h1>

      {/* Role */}
      <p
        style={{
          fontFamily: "'DM Sans', Arial, sans-serif",
          fontSize: "14px",
          fontWeight: 500,
          letterSpacing: "0.04em",
          color: "#FF4F9A",
          textTransform: "none",
          marginBottom: "24px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s",
        }}
      >
        {personal.role}
      </p>

      {/* Tagline */}
      <p
        style={{
          fontFamily: "'DM Sans', Arial, sans-serif",
          fontSize: "clamp(18px, 1.8vw, 22px)",
          fontWeight: 400,
          color: "#B8B8C2",
          maxWidth: "520px",
          lineHeight: 1.7,
          marginBottom: "44px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(14px)",
          transition: "opacity 0.9s ease 0.55s, transform 0.9s ease 0.55s",
        }}
      >
        {personal.tagline}
      </p>

      {/* Social icons */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "44px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.9s ease 0.65s, transform 0.9s ease 0.65s",
        }}
      >
        {socialLinks.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="social-icon"
            title={label}
          >
            <Icon />
          </a>
        ))}
      </div>

      {/* CTA buttons */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.9s ease 0.75s, transform 0.9s ease 0.75s",
        }}
      >
        <button
          className="btn-outline"
          onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
        >
          View Work
        </button>
        <button
          className="btn-gold"
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        >
          Get In Touch
        </button>
      </div>

      {/* Stats row */}
      <div
        style={{
          position: "absolute",
          bottom: "44px",
          left: "52px",
          right: "52px",
          display: "flex",
          justifyContent: "center",
          gap: "clamp(32px, 6vw, 80px)",
          opacity: mounted ? 1 : 0,
          transition: "opacity 1s ease 1s",
        }}
      >
        {personal.stats.map((s) => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <div style={{
              fontFamily: "'DM Sans', Arial, sans-serif",
              fontSize: "clamp(24px, 2.5vw, 34px)",
              fontWeight: 500,
              color: "#FF4F9A",
              lineHeight: 1,
              marginBottom: "6px",
            }}>
              {s.value}
            </div>
            <div style={{
              fontFamily: "'DM Sans', Arial, sans-serif",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.16em",
              color: "#B8B8C2",
              textTransform: "uppercase",
            }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
