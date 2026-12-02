"use client";

const PROJECTS = [
  { id: "01", title: "SamarMart",          tagline: "UK wholesale e-commerce & dropshipping platform",        url: "https://samarmart.uk",       tech: ["WooCommerce", "PHP", "Role-Based Access"] },
  { id: "02", title: "ELFA Electric",       tagline: "Electric motorcycle brand with savings calculator",       url: "https://elfaelectric.com",   tech: ["WooCommerce", "WordPress", "JS"] },
  { id: "03", title: "SoulSearch TV",       tagline: "US streaming / OTT channel with live bookings",          url: "https://soulsearch.tv",      tech: ["WordPress", "Booking System"] },
  { id: "04", title: "Arabic IPTV",         tagline: "Performance-tuned streaming service portal",             url: "https://arabiskiptv.net",    tech: ["WordPress", "Speed Optimization"] },
  { id: "05", title: "Digistartup",         tagline: "SaaS agency website built on Elementor",                 url: "https://digistartup.io",     tech: ["Elementor Pro", "SEO"] },
  { id: "06", title: "RT Movers UAE",       tagline: "Moving & logistics portal for the Dubai market",         url: "https://rtmovers.ae",        tech: ["WordPress", "Lead Capture"] },
  { id: "07", title: "Blue Hills Farms",    tagline: "Real-estate farm plot showcase with payment plans",      url: "https://bluehills.com.pk",   tech: ["WordPress", "Elementor"] },
  { id: "08", title: "Salman Sports",       tagline: "High-volume athletic equipment e-commerce store",        url: "https://salmansports.com",   tech: ["WooCommerce", "Elementor Pro"] },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container">

        {/* Header */}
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
            Selected Work
          </h2>
          <span className="eyebrow">{PROJECTS.length} projects</span>
        </div>

        {/* Index list */}
        <div>
          {PROJECTS.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="project-row reveal"
            >
              <span className="proj-num">{p.id}</span>

              <div>
                <div className="proj-title">{p.title}</div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-3)", marginTop: 4 }}>{p.tagline}</div>
              </div>

              <div className="proj-tags">
                {p.tech.map((t) => (
                  <span key={t} className="proj-tag">{t}</span>
                ))}
              </div>

              <span className="proj-arrow">↗</span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
