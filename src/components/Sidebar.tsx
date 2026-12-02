"use client";

import { useState, useEffect } from "react";

const LINKS = [
  { label: "Work",       href: "#projects"   },
  { label: "About",      href: "#about"      },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        style={{
          position:   "fixed",
          top: 0, left: 0, right: 0,
          zIndex:     100,
          padding:    "0 32px",
          height:     64,
          display:    "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background 0.3s, border-color 0.3s",
          background: scrolled ? "rgba(13,13,13,0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => go("#home")}
          style={{
            background: "none", border: "none",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.95rem", fontWeight: 700,
            color: "var(--text-1)",
            letterSpacing: "-0.02em",
            cursor: "none",
          }}
        >
          MA<span style={{ color: "var(--orange)" }}>.</span>
        </button>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: 36 }} className="hidden-mobile">
          {LINKS.map(({ label, href }) => (
            <button key={label} onClick={() => go(href)} className="nav-item">
              {label}
            </button>
          ))}
        </nav>

        {/* Availability badge + burger */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex", alignItems: "center", gap: 7,
              fontSize: "0.72rem", color: "var(--text-2)",
            }}
            className="hidden-mobile"
          >
            <span className="dot-green" />
            Available
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            style={{ background: "none", border: "none", cursor: "none", display: "none" }}
            className="show-mobile"
            aria-label="Menu"
          >
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <path
                d={open ? "M2 2L20 14M20 2L2 14" : "M0 1H22M0 8H22M0 15H22"}
                stroke="var(--text-1)" strokeWidth="1.5" strokeLinecap="round"
                style={{ transition: "all 0.3s" }}
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 99,
            background: "var(--bg)",
            display: "flex", flexDirection: "column",
            justifyContent: "center", padding: "0 32px",
            gap: 8,
          }}
        >
          {LINKS.map(({ label, href }, i) => (
            <button
              key={label}
              onClick={() => go(href)}
              style={{
                background: "none", border: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(2rem, 10vw, 3.5rem)",
                fontWeight: 700, letterSpacing: "-0.03em",
                color: "var(--text-1)",
                textAlign: "left",
                cursor: "none",
                opacity: 0,
                animation: `fadeUp 0.4s ${i * 0.08}s ease forwards`,
              }}
            >
              {label}
            </button>
          ))}
          <style>{`
            @keyframes fadeUp {
              from { opacity:0; transform: translateY(20px); }
              to   { opacity:1; transform: translateY(0); }
            }
          `}</style>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: block !important; }
        }
      `}</style>
    </>
  );
}
