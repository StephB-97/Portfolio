"use client";

import { useReveal } from "@/hooks/useReveal";
import { experience, awards, certifications } from "@/data/content";

export default function Experience() {
  const { visible, setRef } = useReveal();

  return (
    <section id="experience" style={{ padding: "110px 52px", borderBottom: "1px solid #2A2A30" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
        <div ref={setRef("experience-heading")} className={`reveal ${visible["experience-heading"] ? "visible" : ""}`} style={{ marginBottom: "52px" }}>
          <div className="section-label"><span className="section-divider" /><span>Experience</span></div>
          <h2 style={{ fontSize: "clamp(38px, 4vw, 56px)", fontWeight: 600, letterSpacing: "-0.035em", color: "#F7F7F8", lineHeight: 1.05 }}>Work Experience</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {experience.map((job, index) => (
            <article
              key={`${job.company}-${job.role}`}
              ref={setRef(`experience-${index}`)}
              style={{ minHeight: "300px", display: "flex", flexDirection: "column", padding: "28px", border: "1px solid #2A2A30", borderRadius: "12px", background: "#151518", opacity: visible[`experience-${index}`] ? 1 : 0, transform: visible[`experience-${index}`] ? "translateY(0)" : "translateY(28px)", transition: `opacity .7s ease ${index * .12}s, transform .7s ease ${index * .12}s` }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", color: "#FF4F9A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "40px" }}>
                <span>{job.company}</span><span style={{ color: "#8F8F9B", textAlign: "right" }}>{job.dates}</span>
              </div>
              <h3 style={{ color: "#F7F7F8", fontSize: "22px", lineHeight: 1.25, letterSpacing: "-0.02em", marginBottom: "8px" }}>{job.role}</h3>
              <p style={{ color: "#8F8F9B", fontSize: "14px", marginBottom: "6px" }}>{job.location}</p>
              {job.tech && <p style={{ color: "#8F8F9B", fontSize: "14px", fontStyle: "italic", lineHeight: 1.6 }}>{job.tech}</p>}
              <ul style={{ color: "#B8B8C2", fontSize: "15px", lineHeight: 1.7, marginTop: "18px", paddingLeft: "18px", listStyle: "disc", display: "grid", gap: "12px" }}>
                {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </article>
          ))}
        </div>

        {awards.map((award) => (
          <div key={award.title} style={{ marginTop: "16px", padding: "28px", border: "1px solid #2A2A30", borderRadius: "12px", background: "#151518" }}>
            <div style={{ color: "#FF4F9A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "12px" }}>Award</div>
            <h3 style={{ color: "#F7F7F8", fontSize: "22px", lineHeight: 1.25, letterSpacing: "-0.02em", marginBottom: "8px" }}>{award.title}</h3>
            <p style={{ color: "#B8B8C2", fontSize: "15px", lineHeight: 1.7 }}>{award.desc}</p>
          </div>
        ))}

        {certifications.length > 0 && <p style={{ marginTop: "18px", color: "#8F8F9B", fontSize: "14px" }}>{certifications.map((certification) => `${certification.name} · ${certification.issuer}`).join("  |  ")}</p>}
      </div>
    </section>
  );
}
