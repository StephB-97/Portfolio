"use client";

import { useReveal } from "@/hooks/useReveal";
import { personal } from "@/data/content";

// ── Icons ─────────────────────────────────────────────────────────────────────

function IconLinkedIn() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  );
}

function IconMail() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}

// ── Icon resolver — keeps the data array free of JSX ─────────────────────────

type IconName = "linkedin" | "github" | "mail";

function ContactIcon({ name }: { name: IconName }) {
  if (name === "linkedin") return <IconLinkedIn />;
  if (name === "github")   return <IconGitHub />;
  return <IconMail />;
}

// ── Data ──────────────────────────────────────────────────────────────────────

interface ContactItem {
  label:       string;
  value:       string;
  href:        string;
  description: string;
  iconName:    IconName;
}

const contacts: ContactItem[] = [
  {
    label:       "LinkedIn",
    value:       "stephanie-bernades",
    href:        personal.linkedin,
    description: "Let's connect professionally",
    iconName:    "linkedin",
  },
  {
    label:       "GitHub",
    value:       "StephB-97",
    href:        personal.github,
    description: "See my code and projects",
    iconName:    "github",
  },
  {
    label:       "Email",
    value:       personal.email,
    href:        `mailto:${personal.email}`,
    description: "Direct line — always open",
    iconName:    "mail",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function Contact() {
  const { visible, setRef } = useReveal();

  return (
    <section id="contact" style={{ padding: "100px 52px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>

        {/* Header */}
        <div
          ref={setRef("ct-top")}
          className={`reveal ${visible["ct-top"] ? "visible" : ""}`}
          style={{ marginBottom: "64px" }}
        >
          <div className="section-label">
            <span className="section-divider" />
            <span>Get In Touch</span>
          </div>
          <h2 style={{
            fontSize:      "clamp(40px, 5vw, 68px)",
            fontWeight:    500,
            lineHeight:    1.05,
            letterSpacing: "-0.025em",
            color:         "#F7F7F8",
            marginBottom:  "20px",
          }}>
            Available for the
            <br />
            <em style={{ color: "#FF4F9A" }}>right opportunity.</em>
          </h2>
          <p style={{
            fontSize:   "19px",
            fontWeight: 400,
            color:      "#B8B8C2",
            lineHeight: 1.85,
            maxWidth:   "480px",
          }}>
             Interested in discussing engineering roles, collaborations,
            or opportunities in financial technology.
            Based in {personal.location}.
          </p>
        </div>

        {/* Contact cards */}
        <div
          ref={setRef("ct-cards")}
          className={`reveal delay-2 ${visible["ct-cards"] ? "visible" : ""}`}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap:                 "1px",
            background:          "#2A2A30",
            borderRadius:        "2px",
            overflow:            "hidden",
          }}
        >
          {contacts.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noreferrer"
              style={{
                display:        "flex",
                flexDirection:  "column",
                padding:        "36px 28px",
                background:     "#151518",
                textDecoration: "none",
                transition:     "background 0.3s",
                borderLeft:     "3px solid transparent",
                gap:            "16px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background      = "#1A1A1F";
                e.currentTarget.style.borderLeftColor = "#FF4F9A";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background      = "#151518";
                e.currentTarget.style.borderLeftColor = "transparent";
              }}
            >
              <span style={{ color: "#FF4F9A" }}>
                <ContactIcon name={item.iconName} />
              </span>
              <div>
                <div style={{
                  fontFamily:    "'DM Sans', Arial, sans-serif",
                  fontSize:      "11px",
                  fontWeight:    600,
                  letterSpacing: "0.16em",
                  color:         "#B8B8C2",
                  textTransform: "uppercase",
                  marginBottom:  "6px",
                }}>
                  {item.label}
                </div>
                <div style={{
                  fontFamily:   "'DM Sans', Arial, sans-serif",
                  fontSize:     "17px",
                  fontWeight:   400,
                  color:        "#F7F7F8",
                  marginBottom: "8px",
                  wordBreak:    "break-all",
                }}>
                  {item.value}
                </div>
                <div style={{
                  fontSize:   "13px",
                  fontWeight: 400,
                  color:      "#B8B8C2",
                  lineHeight: 1.5,
                }}>
                  {item.description}
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
