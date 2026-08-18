"use client";

import { useReveal } from "@/hooks/useReveal";
import { projects } from "@/data/content";

function ProjectPreview({ index }: { index: number }) {
  const palettes = [
    { accent: "#FF4F9A", bars: [42, 68, 51, 78, 64, 91, 74] },
    { accent: "#9C7CFF", bars: [71, 48, 83, 58, 90, 69, 82] },
    { accent: "#57D5B0", bars: [55, 76, 61, 84, 49, 72, 94] },
  ];
  const palette = palettes[index % palettes.length];

  return (
    <div aria-hidden="true" style={{ background: "#111116", border: "1px solid #31313A", borderRadius: "10px", height: "220px", overflow: "hidden", padding: "18px", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "26px" }}>
        {["#FF4F9A", "#F6C85F", "#57D5B0"].map((color) => <span key={color} style={{ width: "7px", height: "7px", borderRadius: "50%", background: color }} />)}
        <span style={{ marginLeft: "10px", width: "100px", height: "6px", borderRadius: "999px", background: "#34343D" }} />
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", flex: 1, borderBottom: "1px solid #383842", padding: "0 4px 12px" }}>
        {palette.bars.map((height, barIndex) => (
          <span key={barIndex} style={{ flex: 1, height: `${height}%`, minHeight: "18px", borderRadius: "3px 3px 0 0", background: barIndex === palette.bars.length - 1 ? palette.accent : "#34343D" }} />
        ))}
      </div>
      <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
        <span style={{ width: "72px", height: "7px", borderRadius: "999px", background: palette.accent }} />
        <span style={{ width: "42px", height: "7px", borderRadius: "999px", background: "#4A4A55" }} />
      </div>
    </div>
  );
}

export default function Projects() {
  const { visible, setRef } = useReveal();

  return (
    <section id="projects" style={{ padding: "110px 52px", borderBottom: "1px solid #2A2A30" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
        <div ref={setRef("proj-top")} className={`reveal ${visible["proj-top"] ? "visible" : ""}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "28px", flexWrap: "wrap", marginBottom: "52px" }}>
          <div>
            <div className="section-label"><span className="section-divider" /><span>Selected Work</span></div>
            <h2 style={{ fontSize: "clamp(38px, 4vw, 56px)", fontWeight: 600, letterSpacing: "-0.035em", color: "#F7F7F8", lineHeight: 1.05 }}>Projects with depth.</h2>
          </div>
          <p style={{ maxWidth: "360px", color: "#B8B8C2", fontSize: "16px", lineHeight: 1.7 }}>
            A selection of data, infrastructure, and full-stack products built to solve real problems.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {projects.map((project, index) => (
            <article
              key={project.title}
              ref={setRef(`project-${index}`)}
              style={{ background: "#151518", border: "1px solid #2A2A30", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", opacity: visible[`project-${index}`] ? 1 : 0, transform: visible[`project-${index}`] ? "translateY(0)" : "translateY(28px)", transition: `opacity .7s ease ${index * .12}s, transform .7s ease ${index * .12}s` }}
            >
              <ProjectPreview index={index} />
              <div style={{ padding: "26px 8px 8px", display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ color: "#FF4F9A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>Featured Project · 0{index + 1}</div>
                {project.status && <span className="tag" style={{ alignSelf: "flex-start", color: "#FF86B8", borderColor: "#71334E", background: "#24131C", marginBottom: "12px" }}>{project.status}</span>}
                <h3 style={{ color: "#F7F7F8", fontSize: "24px", lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: "14px" }}>{project.title}</h3>
                <p style={{ color: "#B8B8C2", fontSize: "16px", lineHeight: 1.7, marginBottom: "24px", flexGrow: 1 }}>{project.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "26px" }}>
                  {project.tags.slice(0, 5).map((tag) => <span key={tag} className="tag">{tag}</span>)}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {project.liveDemo ? (
                    <a href={project.liveDemo} target="_blank" rel="noreferrer" className="project-action project-action--primary">Live Demo ↗</a>
                  ) : !project.status && (
                    <span className="project-action project-action--disabled" aria-disabled="true">Live Demo</span>
                  )}
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer" className="project-action">GitHub Repository ↗</a>
                  ) : !project.status && (
                    <span className="project-action project-action--disabled" aria-disabled="true">GitHub Repository</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
