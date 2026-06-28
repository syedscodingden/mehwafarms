"use client";

import { useState } from "react";
import { Leaf, Camera, AtSign, Globe, Play, Send, ArrowUpRight } from "lucide-react";

const navCols = [
  {
    heading: "Explore",
    links: ["Our Story", "The Farm", "Sustainability", "Press"],
  },
  {
    heading: "Shop",
    links: ["Weekly Box", "Seasonal Bundles", "Herb Garden", "Gift Cards"],
  },
  {
    heading: "Connect",
    links: ["Visit the Farm", "Events Calendar", "Schools Programme", "Wholesale"],
  },
];

const socials = [
  { icon: Camera, label: "Instagram" },
  { icon: AtSign, label: "Twitter / X" },
  { icon: Globe, label: "Facebook" },
  { icon: Play, label: "YouTube" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <footer style={{ backgroundColor: "#0F1E12", color: "#ffffff" }}>
      {/* Newsletter */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "56px 24px" }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div style={{ maxWidth: "448px" }}>
            <h3
              className="text-2xl font-bold mb-2"
              style={{ fontFamily: "'Lora', serif" }}
            >
              Seasonal notes, straight to you.
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif" }}
            >
              What&apos;s ready to harvest, upcoming events, and honest stories from the field — once a week, no noise.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex w-full md:w-auto gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 md:w-64 px-5 py-3 rounded-full text-white text-sm outline-none"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  fontFamily: "'Inter', sans-serif",
                }}
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold active:scale-95 transition-transform"
                style={{
                  backgroundColor: "#A8D5B5",
                  color: "#1A3A2A",
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                <Send size={14} />
                Subscribe
              </button>
            </form>
          ) : (
            <div
              className="flex items-center gap-3 px-6 py-3 rounded-full"
              style={{ border: "1px solid rgba(168,213,181,0.4)", backgroundColor: "rgba(168,213,181,0.1)" }}
            >
              <Leaf size={16} color="#A8D5B5" />
              <span
                className="text-sm font-medium"
                style={{ color: "#A8D5B5", fontFamily: "'Inter', sans-serif" }}
              >
                You&apos;re in — see you next harvest!
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main body */}
      <div className="py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4 lg:col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#2D5C3F" }}
                >
                  <Leaf size={18} color="#A8D5B5" />
                </div>
                <span
                  className="font-bold text-xl tracking-tight"
                  style={{ fontFamily: "'Lora', serif", color: "#ffffff" }}
                >
                  Mehwa<span style={{ color: "#E8A882" }}>.</span>
                </span>
              </div>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif", maxWidth: "280px" }}
              >
                Nurturing nature, feeding community. A modern farm rooted in transparency, care, and the seasons.
              </p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    aria-label={label}
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "rgba(255,255,255,0.4)",
                      backgroundColor: "transparent",
                    }}
                  >
                    <Icon size={15} />
                  </button>
                ))}
              </div>
            </div>

            {/* Nav columns */}
            {navCols.map(({ heading, links }) => (
              <div key={heading}>
                <p
                  className="mb-5"
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  {heading}
                </p>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link}>
                      <button
                        className="text-sm flex items-center gap-1 group"
                        style={{
                          color: "rgba(255,255,255,0.5)",
                          fontFamily: "'Inter', sans-serif",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        {link}
                        <ArrowUpRight size={10} style={{ opacity: 0 }} className="group-hover:opacity-100 transition-opacity" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="py-6 px-6 lg:px-10"
        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div
          className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", fontFamily: "'Inter', sans-serif" }}
        >
          <span>© 2026 Mehwa Farms. All rights reserved.</span>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((t) => (
              <button
                key={t}
                style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
