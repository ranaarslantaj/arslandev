"use client";

const MARQUEE = [
  "WordPress", "·", "React.js", "·", "Next.js", "·", "WooCommerce",
  "·", "Tailwind", "·", "TypeScript", "·", "Figma", "·", "Dynatrace",
  "·", "SolarWinds", "·", "AWS", "·", "Firebase", "·", "Shopify",
  "·", "PHP", "·", "GoHighLevel", "·", "Git",
  // duplicate for seamless loop
  "WordPress", "·", "React.js", "·", "Next.js", "·", "WooCommerce",
  "·", "Tailwind", "·", "TypeScript", "·", "Figma", "·", "Dynatrace",
  "·", "SolarWinds", "·", "AWS", "·", "Firebase", "·", "Shopify",
  "·", "PHP", "·", "GoHighLevel", "·", "Git",
];

export default function HeroSection() {
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* Main hero content */}
      <div
        className="container"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          paddingBottom: 64,
          paddingTop: 120,
        }}
      >
        {/* Eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
          <span className="dot-green" />
          <span className="eyebrow">Available for projects · Islamabad, PK</span>
        </div>

        {/* Giant name — the centrepiece */}
        <div style={{ marginBottom: 48 }}>
          <h1
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(3.5rem, 10vw, 9rem)",
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
              color: "var(--text-1)",
            }}
          >
            Muhammad
            <br />
            <span style={{ color: "var(--orange)" }}>Arslan</span>
            <span style={{ color: "var(--text-3)" }}>.</span>
          </h1>
        </div>

        {/* Bottom row: description left, CTAs right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            alignItems: "flex-end",
            borderTop: "1px solid var(--line)",
            paddingTop: 36,
          }}
          className="hero-bottom"
        >
          <div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
              Web &amp; Frontend Developer
            </p>
            <p style={{ fontSize: "0.9rem", color: "var(--text-2)", lineHeight: 1.75, maxWidth: 400 }}>
              2.5+ years building fast, SEO-ready websites with
              WordPress, React, and Next.js for clients in the UK,
              UAE, US, and beyond.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-end" }}>
            <a
              href="#projects"
              className="link-arrow"
              style={{ fontSize: "1rem" }}
              onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
            >
              View Selected Work <span className="arrow">↗</span>
            </a>
            <a
              href="mailto:ranaarslantaj@gmail.com"
              className="link-arrow"
              style={{ color: "var(--text-2)", fontSize: "0.875rem" }}
            >
              ranaarslantaj@gmail.com <span className="arrow" style={{ borderColor: "var(--line)" }}>→</span>
            </a>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{ display: "flex", gap: 48, marginTop: 48, flexWrap: "wrap" }}
        >
          {[
            { n: "2.5+", l: "Years exp." },
            { n: "20+",  l: "Projects" },
            { n: "15+",  l: "Clients" },
            { n: "5+",   l: "Countries" },
          ].map(({ n, l }) => (
            <div key={l}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.6rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--text-1)" }}>
                {n}
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-3)", marginTop: 2, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee strip */}
      <div
        style={{
          borderTop: "1px solid var(--line)",
          padding: "12px 0",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 60, background: "linear-gradient(to right, var(--bg), transparent)", zIndex: 1, pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 60, background: "linear-gradient(to left, var(--bg), transparent)", zIndex: 1, pointerEvents: "none" }} />
        <div className="marquee-track">
          {MARQUEE.map((item, i) => (
            <span
              key={i}
              style={{
                fontSize: "0.68rem",
                fontWeight: item === "·" ? 400 : 500,
                color: item === "·" ? "var(--text-3)" : "var(--text-2)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                paddingRight: 20,
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .hero-bottom { grid-template-columns: 1fr !important; }
          .hero-bottom > div:last-child { align-items: flex-start !important; }
        }
      `}</style>
    </section>
  );
}
