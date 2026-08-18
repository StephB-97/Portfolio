"use client";

import { useReveal } from "@/hooks/useReveal";
import { personal } from "@/data/content";

export default function About() {
  const { visible, setRef } = useReveal();

  return (
    <section
      id="about"
      style={{ padding: "110px 52px", borderBottom: "1px solid #2A2A30" }}
    >
      <div
        style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "90px", alignItems: "start",
        }}
      >
        {/* Left — heading */}
        <div>
          <div
            ref={setRef("about-label")}
            className={`reveal ${visible["about-label"] ? "visible" : ""}`}
          >
            <div className="section-label" style={{ marginBottom: "28px" }}>
              <span className="section-divider" />
              <span>About Me</span>
            </div>
            <h2
              style={{
                fontSize: "clamp(34px, 3.5vw, 50px)",
                fontWeight: 300, lineHeight: 1.2,
                letterSpacing: "-0.01em", color: "#F7F7F8",
              }}
            >
              Systems that are correct under pressure — that&rsquo;s the standard I build to.
            </h2>
          </div>
        </div>

        {/* Right — bio */}
        <div
          ref={setRef("about-body")}
          className={`reveal delay-1 ${visible["about-body"] ? "visible" : ""}`}
          style={{ paddingTop: "52px" }}
        >
          <p style={{ fontSize: "19px", fontWeight: 400, lineHeight: 1.8, color: "#B8B8C2", marginBottom: "22px" }}>
            {personal.bio1}
          </p>
          <p style={{ fontSize: "19px", fontWeight: 400, lineHeight: 1.8, color: "#B8B8C2" }}>
            {personal.bio2}
          </p>
        </div>
      </div>
    </section>
  );
}
