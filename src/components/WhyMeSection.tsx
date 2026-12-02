"use client";

const WHY = [
  {
    num: "01",
    title: "Performance-Driven Engineering",
    desc: "Enterprise monitoring expertise (Dynatrace & SolarWinds) means every site I build passes Core Web Vitals and stays fast under real-world load.",
  },
  {
    num: "02",
    title: "Business-Focused Execution",
    desc: "Every layout, CTA, and database query is designed around one goal: converting visitors into paying customers or qualified leads.",
  },
  {
    num: "03",
    title: "Seamless Global Collaboration",
    desc: "Experienced working with international clients remotely — clear communication, structured handoffs, and reliable sprint delivery.",
  },
  {
    num: "04",
    title: "Full Lifecycle Delivery",
    desc: "From Figma to deployment — I handle design translation, custom code, payment setup, speed tuning, and post-launch support.",
  },
];

const PROCESS = [
  { step: "01", title: "Discovery",     desc: "Align on your goals, audience, and project scope." },
  { step: "02", title: "Architecture",  desc: "Design review, tech stack selection, and planning." },
  { step: "03", title: "Development",   desc: "Clean code, integrations, and CMS or frontend setup." },
  { step: "04", title: "QA & Optimize", desc: "Device testing, speed tuning, and SEO verification." },
  { step: "05", title: "Launch",        desc: "Zero-downtime deploy, handover docs, and support." },
];

export default function WhyMeSection() {
  return (
    <>
      {/* Why Me */}
      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: 56,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "var(--text-1)",
              }}
            >
              Why Work With Me
            </h2>
            <span className="eyebrow">4 principles</span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              borderTop: "1px solid var(--line)",
            }}
            className="why-editorial-grid"
          >
            {WHY.map((item, i) => (
              <div
                key={item.num}
                className="reveal"
                style={{
                  padding: "36px 32px",
                  borderBottom: "1px solid var(--line)",
                  borderRight: i % 2 === 0 ? "1px solid var(--line)" : "none",
                }}
              >
                <div
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    color: "var(--orange)",
                    letterSpacing: "0.08em",
                    marginBottom: 16,
                  }}
                >
                  {item.num}
                </div>
                <h3
                  className="font-display"
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "var(--text-1)",
                    marginBottom: 10,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.75 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div style={{ marginBottom: 56 }}>
            <div className="eyebrow" style={{ marginBottom: 16 }}>Process</div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "var(--text-1)",
              }}
            >
              From idea to{" "}
              <span style={{ color: "var(--orange)" }}>launch.</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 24,
              borderTop: "1px solid var(--line)",
              paddingTop: 36,
            }}
            className="process-editorial-grid"
          >
            {PROCESS.map((step, i) => (
              <div
                key={step.step}
                className="reveal"
                style={{
                  transitionDelay: `${i * 0.06}s`,
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontSize: "2rem",
                    fontWeight: 700,
                    color: i === 2 ? "var(--orange)" : "var(--text-3)",
                    lineHeight: 1,
                    marginBottom: 16,
                  }}
                >
                  {step.step}
                </div>
                <h3
                  className="font-display"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "var(--text-1)",
                    marginBottom: 8,
                    letterSpacing: "-0.015em",
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-2)", lineHeight: 1.65 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .why-editorial-grid { grid-template-columns: 1fr !important; }
            .why-editorial-grid > div { border-right: none !important; padding: 28px 0 !important; }
            .process-editorial-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 32px 24px !important; }
          }
          @media (max-width: 480px) {
            .process-editorial-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}
