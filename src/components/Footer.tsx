"use client";

import { personal } from "@/data/content";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "28px 52px",
        borderTop: "1px solid #181816",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontFamily: "'DM Sans', Arial, sans-serif",
          fontSize: "18px", fontWeight: 500,
          letterSpacing: "0.06em", color: "#2A2A30",
        }}
      >
        {personal.initials}
      </span>

      <span
        style={{
          fontFamily: "'DM Sans', Arial, sans-serif",
          fontSize: "12px", letterSpacing: "0.04em", color: "#8F8F9B",
        }}
      >
        © {new Date().getFullYear()} · {personal.name}
      </span>

      <div style={{ display: "flex", gap: "28px" }}>
        {[
          { label: "GitHub",   href: personal.github },
          { label: "LinkedIn", href: personal.linkedin },
          { label: "Resume",   href: personal.resume },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "'DM Sans', Arial, sans-serif",
              fontSize: "11px", letterSpacing: "0.12em",
              color: "#8F8F9B", textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#FF4F9A")}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "#8F8F9B")}
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
