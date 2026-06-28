"use client";

import { useState, useEffect } from "react";
import { Menu, X, Leaf } from "lucide-react";

const navLinks = [
  { label: "Our Story", href: "#about" },
  { label: "Produce",   href: "#harvest" },
  { label: "Journey",   href: "#journey" },
  { label: "Visit Us",  href: "#visit" },
];

export default function Navbar() {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const pillBg     = scrolled ? "rgba(250,247,242,0.82)" : "rgba(20,40,28,0.4)";
  const pillBorder = scrolled ? "1px solid rgba(212,237,217,0.55)" : "1px solid rgba(255,255,255,0.18)";
  const pillShadow = scrolled ? "0 4px 24px rgba(0,0,0,0.08)" : "0 4px 24px rgba(0,0,0,0.22)";
  const linkColor  = scrolled ? "rgba(44,44,44,0.8)"  : "rgba(255,255,255,0.92)";
  const logoColor  = scrolled ? "#1A3A2A" : "#ffffff";
  const iconColor  = scrolled ? "#2C2C2C" : "#ffffff";

  return (
    <header
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        padding: "16px 20px 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Pill nav — centred, full width up to max */}
      <nav
        style={{
          width: "100%",
          maxWidth: "1100px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          borderRadius: "999px",
          backgroundColor: pillBg,
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: pillBorder,
          boxShadow: pillShadow,
          transition: "background-color 0.4s ease, border 0.4s ease, box-shadow 0.4s ease",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" }}
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        >
          <div style={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: "#2D5C3F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Leaf size={17} color="#A8D5B5" />
          </div>
          <span style={{ fontFamily: "'Lora', serif", fontSize: "1.15rem", fontWeight: 700, color: logoColor, transition: "color 0.4s ease", lineHeight: 1 }}>
            Mehwa<span style={{ color: "#C4714B" }}>.</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="nav-desktop" style={{ alignItems: "center", gap: "32px", listStyle: "none", margin: 0, padding: 0 }}>
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => handleNav(href)}
                style={{ color: linkColor, fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.02em", background: "none", border: "none", cursor: "pointer", transition: "color 0.4s ease" }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="nav-desktop" style={{ alignItems: "center" }}>
          <button
            onClick={() => handleNav("#harvest")}
            style={{
              padding: "8px 20px",
              borderRadius: "999px",
              fontSize: "0.875rem",
              fontWeight: 600,
              fontFamily: "'Montserrat', sans-serif",
              color: "#ffffff",
              backgroundColor: scrolled ? "#2D5C3F" : "rgba(255,255,255,0.18)",
              border: scrolled ? "none" : "1px solid rgba(255,255,255,0.45)",
              backdropFilter: scrolled ? "none" : "blur(8px)",
              cursor: "pointer",
              transition: "background-color 0.4s ease",
            }}
          >
            Shop Harvest
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-mobile"
          style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", color: iconColor, alignItems: "center", justifyContent: "center" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown — same width as pill */}
      <div
        className="nav-mobile"
        style={{
          width: "100%",
          maxWidth: "1100px",
          flexDirection: "column",
          overflow: "hidden",
          maxHeight: open ? "300px" : "0px",
          opacity: open ? 1 : 0,
          marginTop: "8px",
          borderRadius: "24px",
          backgroundColor: "rgba(250,247,242,0.92)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(212,237,217,0.55)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          transition: "max-height 0.3s ease, opacity 0.3s ease",
        }}
      >
        <ul style={{ listStyle: "none", margin: 0, padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => handleNav(href)}
                style={{ width: "100%", textAlign: "left", fontSize: "1rem", fontWeight: 500, color: "#2C2C2C", fontFamily: "'Inter', sans-serif", background: "none", border: "none", cursor: "pointer", padding: "4px 0" }}
              >
                {label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleNav("#harvest")}
              style={{ width: "100%", padding: "12px 20px", borderRadius: "999px", fontSize: "0.875rem", fontWeight: 600, color: "#ffffff", backgroundColor: "#2D5C3F", fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", marginTop: "4px" }}
            >
              Shop Harvest
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
