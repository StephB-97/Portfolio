"use client";

import { useReveal } from "@/hooks/useReveal";
import { skills } from "@/data/content";

export default function Skills() {
  const { visible, setRef } = useReveal();

  return (
    <section
      id="skills"
      style={{ padding: "110px 52px", borderBottom: "1px solid #2A2A30" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div
          ref={setRef("sk-top")}
          className={`reveal ${visible["sk-top"] ? "visible" : ""}`}
          style={{ marginBottom: "56px" }}
        >
          <div className="section-label">
            <span className="section-divider" />
            <span>Tech Stack</span>
          </div>
          <h2 style={{ fontSize: "clamp(34px, 3.5vw, 50px)", fontWeight: 600, letterSpacing: "-0.01em", color: "#F7F7F8" }}>
            Technical Capabilities
          </h2>
        </div>

        {/* Skill rows — slide in from the left */}
        {skills.map((s, i) => (
          <div
            key={s.category}
            ref={setRef(`sk${i}`)}
            className="skill-row reveal-left"
            style={{
              opacity: visible[`sk${i}`] ? 1 : 0,
              transform: visible[`sk${i}`] ? "translateX(0)" : "translateX(-28px)",
              transition: `opacity 0.65s ease ${i * 0.1}s, transform 0.65s ease ${i * 0.1}s`,
            }}
          >
            <span
              style={{
                fontFamily: "'DM Sans', Arial, sans-serif",
                fontSize: "12px", letterSpacing: "0.14em",
                color: "#F7F7F8", textTransform: "none",
              }}
            >
              {s.category}
            </span>
            <span style={{ fontSize: "17px", fontWeight: 400, color: "#B8B8C2", lineHeight: 1.7 }}>
              {s.items}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
