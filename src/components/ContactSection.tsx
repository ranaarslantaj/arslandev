"use client";

import { useState } from "react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("ranaarslantaj@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="section"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <div className="container">

        {/* Giant CTA headline */}
        <div className="reveal" style={{ marginBottom: 80 }}>
          <div className="eyebrow" style={{ marginBottom: 32 }}>Contact</div>
          <h2
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(2.5rem, 8vw, 7rem)",
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
              color: "var(--text-1)",
              marginBottom: 0,
            }}
          >
            Let&apos;s build
            <br />
            something
            <br />
            <span style={{ color: "var(--orange)" }}>great.</span>
          </h2>
        </div>

        {/* Two-col: message + info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            borderTop: "1px solid var(--line)",
            paddingTop: 48,
          }}
          className="contact-cols"
        >
          <div className="reveal reveal-delay-1">
            <p style={{ fontSize: "0.9rem", color: "var(--text-2)", lineHeight: 1.8, marginBottom: 36 }}>
              Whether you&apos;re planning a new website, optimizing an existing store, or need
              an experienced developer for your team — I&apos;d love to hear about it.
            </p>
            <a href="mailto:ranaarslantaj@gmail.com" className="link-arrow" style={{ fontSize: "1rem" }}>
              Send me an email <span className="arrow">→</span>
            </a>
          </div>

          <div className="reveal reveal-delay-2" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {[
              {
                label: "Email",
                value: "ranaarslantaj@gmail.com",
                action: copy,
                note: copied ? "Copied ✓" : "Click to copy",
              },
              {
                label: "WhatsApp",
                value: "+92 306 1597797",
                href: "tel:+923061597797",
              },
              {
                label: "LinkedIn",
                value: "/in/ranaarslantajj",
                href: "https://linkedin.com/in/ranaarslantajj",
              },
            ].map(({ label, value, href, action, note }) => (
              <div key={label}>
                <div style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 6 }}>
                  {label}
                </div>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    style={{ fontSize: "0.9rem", color: "var(--text-1)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--orange)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-1)")}
                  >
                    {value}
                  </a>
                ) : (
                  <button
                    onClick={action}
                    style={{
                      background: "none", border: "none",
                      fontSize: "0.9rem", color: "var(--text-1)",
                      cursor: "none", padding: 0,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--orange)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-1)")}
                  >
                    {value}
                    {note && <span style={{ fontSize: "0.68rem", color: "var(--text-3)", marginLeft: 10 }}>{note}</span>}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 640px) {
          .contact-cols { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
