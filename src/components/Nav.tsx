"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/content";

const links = [
  { id: "about",      label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects",   label: "Projects" },
  { id: "skills",     label: "Skills" },
  { id: "contact",    label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 200,
          height: "62px",
          padding: "0 clamp(20px, 6vw, 52px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled || menuOpen ? "rgba(11,11,13,0.94)" : "rgba(11,11,13,0.55)",
          borderBottom: scrolled || menuOpen ? "1px solid #2A2A30" : "1px solid transparent",
          backdropFilter: "blur(14px)",
          transition: "all 0.4s ease",
        }}
      >
        {/* Initials logo */}
        <button
          onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{
            fontFamily: "'DM Sans', Arial, sans-serif",
            fontSize: "22px",
            fontWeight: 500,
            letterSpacing: "0.06em",
            color: "#F7F7F8",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          {personal.initials}
        </button>

        {/* Nav links (desktop) */}
        <div className="nav-links-desktop">
          {links.map(({ id, label }) => (
            <button key={id} className="nav-link" onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
        </div>

        {/* Resume CTA (desktop) */}
        <a
          href={personal.resume}
          target="_blank"
          rel="noreferrer"
          className="btn-outline nav-desktop-only"
          style={{ padding: "8px 22px", fontSize: "11px" }}
        >
          Resume
        </a>

        {/* Mobile menu toggle */}
        <button
          className="nav-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          style={{ background: "none", border: "none", color: "#F7F7F8", cursor: "pointer", padding: "6px" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6l-12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown panel */}
      <div
        className={`nav-mobile-panel${menuOpen ? " is-open" : ""}`}
        style={{
          position: "fixed",
          top: "62px", left: 0, right: 0,
          zIndex: 199,
          flexDirection: "column",
          padding: "8px 20px 24px",
          background: "rgba(11,11,13,0.98)",
          borderBottom: "1px solid #2A2A30",
          backdropFilter: "blur(14px)",
        }}
      >
        {links.map(({ id, label }) => (
          <button
            key={id}
            className="nav-link"
            onClick={() => scrollTo(id)}
            style={{ textAlign: "left", padding: "14px 4px", fontSize: "16px" }}
          >
            {label}
          </button>
        ))}
        <a
          href={personal.resume}
          target="_blank"
          rel="noreferrer"
          className="btn-outline"
          style={{ marginTop: "12px", textAlign: "center", padding: "12px 22px", fontSize: "13px" }}
          onClick={() => setMenuOpen(false)}
        >
          Resume
        </a>
      </div>
    </>
  );
}
