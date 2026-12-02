"use client";

const SKILLS: Record<string, string[]> = {
  Frontend:            ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Responsive Design"],
  "CMS & E-commerce":  ["WordPress", "Elementor Pro", "WPBakery", "Divi", "WooCommerce", "Shopify", "Wix", "GoHighLevel"],
  "Cloud & Monitoring":["Dynatrace", "SolarWinds", "AWS EC2", "AWS S3", "AWS RDS", "Firebase", "OneAgent"],
  "Tools":             ["Git", "GitHub", "Figma-to-Web", "Core Web Vitals", "On-Page SEO", "REST APIs"],
};

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">

        {/* Top — pull quote style */}
        <div
          style={{
            borderTop: "1px solid var(--line)",
            paddingTop: 64,
            marginBottom: 80,
          }}
        >
          <div className="eyebrow" style={{ marginBottom: 32 }}>About</div>
          <p
            className="reveal"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(1.3rem, 3vw, 2rem)",
              fontWeight: 500,
              lineHeight: 1.4,
              letterSpacing: "-0.02em",
              color: "var(--text-1)",
              maxWidth: 780,
            }}
          >
            I build websites that{" "}
            <em style={{ fontStyle: "normal", color: "var(--orange)" }}>actually perform.</em>{" "}
            Not just visually — I mean fast load times, clean code, and results you can measure.
            My background in enterprise monitoring gives me an edge most frontend developers don&apos;t have.
          </p>
        </div>

        {/* Two-col: bio + skills */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}
          className="about-cols"
        >
          {/* Bio */}
          <div className="reveal reveal-delay-1">
            <p style={{ fontSize: "0.9rem", color: "var(--text-2)", lineHeight: 1.85, marginBottom: 20 }}>
              2.5+ years of experience across WordPress, WooCommerce, React, and Next.js —
              building everything from UK wholesale platforms to UAE logistics portals and
              US streaming channels.
            </p>
            <p style={{ fontSize: "0.9rem", color: "var(--text-2)", lineHeight: 1.85, marginBottom: 20 }}>
              My current work as a Technical Consultant at Synergy Computers — using Dynatrace
              and SolarWinds for distributed trace analysis and alerting — means I look at
              every site I build through a performance lens from day one.
            </p>
            <p style={{ fontSize: "0.9rem", color: "var(--text-2)", lineHeight: 1.85, marginBottom: 40 }}>
              I&apos;ve worked with clients in the UK, UAE, US, and Pakistan, mostly remote,
              always deadline-aware.
            </p>

            {/* Education */}
            <div style={{ borderLeft: "2px solid var(--orange)", paddingLeft: 20 }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-1)", marginBottom: 4 }}>
                BS Computer Science · 2020–2024
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-3)" }}>
                Federal Urdu University, Islamabad
              </div>
            </div>
          </div>

          {/* Skills — inline text, not cards */}
          <div className="reveal reveal-delay-2">
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {Object.entries(SKILLS).map(([cat, items]) => (
                <div key={cat}>
                  <div
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--text-3)",
                      marginBottom: 10,
                    }}
                  >
                    {cat}
                  </div>
                  <p className="skill-inline">
                    {items.map((s, i) => (
                      <span key={s}>
                        <span>{s}</span>
                        {i < items.length - 1 && (
                          <span style={{ color: "var(--text-3)", margin: "0 6px" }}>·</span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-cols { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
