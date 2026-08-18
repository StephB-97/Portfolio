"use client";

import { education } from "@/data/content";
import { useReveal } from "@/hooks/useReveal";

export default function Education() {
  const { visible, setRef } = useReveal();

  return (
    <section id="education" style={{ padding: "82px 52px", borderBottom: "1px solid #2A2A30" }}>
      <div ref={setRef("education")} className={`reveal ${visible.education ? "visible" : ""}`} style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px", border: "1px solid #2A2A30", borderRadius: "12px", background: "#111116", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "28px", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
          <div aria-hidden="true" style={{ width: "48px", height: "48px", border: "1px solid #5A3145", borderRadius: "8px", background: "#1D1219", display: "grid", placeItems: "center", color: "#FF4F9A", flexShrink: 0 }}>
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="m2 10 10-5 10 5-10 5-10-5Z" />
              <path d="M6 12.5V17c3 2 9 2 12 0v-4.5" />
              <path d="M22 10v6" />
            </svg>
          </div>
          <div>
            <div className="section-label" style={{ marginBottom: "13px" }}><span className="section-divider" /><span>Academic foundation</span></div>
            <h2 style={{ color: "#F7F7F8", fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: "8px" }}>{education.degree}</h2>
            <p style={{ color: "#B8B8C2", fontSize: "16px", marginBottom: "10px" }}>{education.school} · {education.location}</p>
            <p style={{ color: "#8F8F9B", fontSize: "14px", maxWidth: "720px" }}>{education.coursework}</p>
          </div>
        </div>
        <span style={{ color: "#FF4F9A", fontSize: "14px", fontWeight: 700, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{education.dates}</span>
      </div>
    </section>
  );
}
