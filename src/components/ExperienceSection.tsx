"use client";

const EXP = [
  {
    period: "Jul 2026 — Now",
    role: "Junior Technical Consultant",
    co: "Synergy Computers",
    loc: "Islamabad",
    current: true,
    bullets: [
      "Dynatrace OneAgent deployment across distributed environments",
      "Root cause analysis via distributed trace and log inspection",
      "SolarWinds alerting dashboards for proactive incident response",
    ],
  },
  {
    period: "Apr 2024 — Now",
    role: "Freelance Web Developer",
    co: "Self-employed",
    loc: "Remote · International",
    current: true,
    bullets: [
      "Custom WordPress and WooCommerce builds for UK, UAE, and US clients",
      "Multilingual storefronts and payment gateway integrations",
      "Full project lifecycle — scoping to post-launch support",
    ],
  },
  {
    period: "Jan 2025 — Apr 2026",
    role: "WordPress Developer",
    co: "Digistartup Group",
    loc: "Remote",
    current: false,
    bullets: [
      "Figma-to-WordPress with Elementor Pro, 100% cross-device fidelity",
      "PageSpeed optimization: scores improved from [X] to [X]",
      "WooCommerce and SaaS landing page development",
    ],
  },
  {
    period: "Mar 2024 — Jun 2024",
    role: "AWS Intern",
    co: "NAVTTC",
    loc: "Islamabad",
    current: false,
    bullets: [
      "EC2 instance setup and S3 asset storage configuration",
      "RDS provisioning with automated backup policies",
      "Cloud architecture fundamentals for web deployments",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <div className="container">

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 56, flexWrap: "wrap", gap: 16 }}>
          <h2
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              color: "var(--text-1)",
            }}
          >
            Experience
          </h2>
        </div>

        <div>
          {EXP.map((e, i) => (
            <div key={i} className="exp-row reveal">
              {/* Left: period */}
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-3)", marginBottom: 6 }}>
                  {e.period}
                </div>
                {e.current && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span className="dot-green" style={{ width: 5, height: 5 }} />
                    <span style={{ fontSize: "0.65rem", color: "#4ade80", letterSpacing: "0.08em", textTransform: "uppercase" }}>Current</span>
                  </div>
                )}
              </div>

              {/* Right: detail */}
              <div>
                <div style={{ marginBottom: 4 }}>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      color: "var(--text-1)",
                    }}
                  >
                    {e.role}
                  </span>
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-3)", marginBottom: 20 }}>
                  {e.co} · {e.loc}
                </div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                  {e.bullets.map((b, j) => (
                    <li key={j} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <span style={{ color: "var(--orange)", marginTop: 2, flexShrink: 0, fontSize: "0.6rem" }}>▸</span>
                      <span style={{ fontSize: "0.85rem", color: "var(--text-2)", lineHeight: 1.65 }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
