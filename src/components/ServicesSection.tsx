"use client";

const SERVICES = [
  {
    num: "01",
    title: "React & Next.js Development",
    desc: "Fast, dynamic frontends using modern React patterns. Server-side rendering, clean component architecture, and smooth user experiences built to scale.",
    deliverables: ["App Router", "TypeScript", "API Integration"],
  },
  {
    num: "02",
    title: "WordPress & WooCommerce",
    desc: "Custom themes, Elementor builds, and fully-featured e-commerce stores with payment gateways, role-based pricing, and multilingual support.",
    deliverables: ["Custom PHP", "Elementor Pro", "Payment Gateways"],
  },
  {
    num: "03",
    title: "Speed & Core Web Vitals",
    desc: "In-depth performance audits using real monitoring tools. I eliminate bloat, fix LCP/CLS issues, and get your scores where they need to be.",
    deliverables: ["Dynatrace Insights", "Caching", "Asset Optimization"],
  },
  {
    num: "04",
    title: "Figma-to-Web",
    desc: "Pixel-perfect implementation of design files into responsive, accessible code — desktop to mobile, every breakpoint covered.",
    deliverables: ["Responsive CSS", "Tailwind", "Cross-Browser QA"],
  },
  {
    num: "05",
    title: "Technical SEO",
    desc: "Semantic HTML, clean site architecture, schema markup, and indexability improvements so search engines can find and rank your content.",
    deliverables: ["Semantic Markup", "Schema", "Site Architecture"],
  },
  {
    num: "06",
    title: "Platform Integration",
    desc: "Connect your site to CRMs, booking systems, payment processors, and marketing tools. From Shopify to GoHighLevel, I make it work together.",
    deliverables: ["GoHighLevel", "Booking Flows", "REST APIs"],
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="section"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "300px 1fr",
            gap: 64,
            alignItems: "start",
          }}
          className="services-layout"
        >
          {/* Left sticky intro */}
          <div className="reveal" style={{ position: "sticky", top: 96 }}>
            <div className="eyebrow" style={{ marginBottom: 20 }}>Services</div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
                fontWeight: 700,
                lineHeight: 1.1,
                color: "var(--text-1)",
                marginBottom: 16,
              }}
            >
              What I bring to{" "}
              <span style={{ color: "var(--orange)" }}>your project.</span>
            </h2>
            <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.75 }}>
              End-to-end web development focused on speed, clarity, and measurable business outcomes.
            </p>
          </div>

          {/* Right hairline list */}
          <div>
            {SERVICES.map((s, i) => (
              <div
                key={s.num}
                className="reveal"
                style={{
                  padding: "32px 0",
                  borderTop: i === 0 ? "1px solid var(--line)" : "none",
                  borderBottom: "1px solid var(--line)",
                  display: "grid",
                  gridTemplateColumns: "48px 1fr",
                  gap: 20,
                  alignItems: "start",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    color: "var(--orange)",
                    fontVariantNumeric: "tabular-nums",
                    paddingTop: 4,
                  }}
                >
                  {s.num}
                </span>

                <div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: 600,
                      color: "var(--text-1)",
                      marginBottom: 10,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-2)",
                      lineHeight: 1.7,
                      marginBottom: 16,
                      maxWidth: 520,
                    }}
                  >
                    {s.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {s.deliverables.map((item) => (
                      <span key={item} className="proj-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .services-layout { grid-template-columns: 1fr !important; gap: 40px !important; }
          .services-layout > div:first-child { position: static !important; }
        }
      `}</style>
    </section>
  );
}
