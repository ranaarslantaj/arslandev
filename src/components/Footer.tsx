"use client";

export default function Footer() {
  const year = 2026;

  return (
    <footer
      style={{
        borderTop: "1px solid var(--line)",
        padding: "32px 0",
        background: "var(--bg)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            className="font-display"
            style={{
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "var(--text-1)",
            }}
          >
            MA<span style={{ color: "var(--orange)" }}>.</span>
          </span>
          <span style={{ fontSize: "0.78rem", color: "var(--text-3)" }}>
            © {year} Muhammad Arslan
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {[
            { label: "Email",    href: "mailto:ranaarslantaj@gmail.com" },
            { label: "LinkedIn", href: "https://linkedin.com/in/ranaarslantajj" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="nav-item"
              style={{ fontSize: "0.78rem" }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
