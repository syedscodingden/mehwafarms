"use client";

import { useEffect, useRef } from "react";
import { Sprout, Eye, Users } from "lucide-react";

const principles = [
  {
    icon: Sprout,
    title: "Sustainable Practices",
    body: "We farm in harmony with the land — composting, crop rotation, and water conservation are not extras; they're the foundation of every decision we make.",
    accent: "#2D5C3F",
    bg: "#D4EDD9",
    img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    body: "Walk our fields any day. Every batch is labelled with the plot it grew on, the week it was harvested, and the hands that picked it.",
    accent: "#C4714B",
    bg: "#F2E8D9",
    img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
  },
  {
    icon: Users,
    title: "Community First",
    body: "From CSA boxes to school programmes, Mehwa Farms exists to nourish the neighbourhood — not just fill shelves. 10% of every harvest goes to local food banks.",
    accent: "#2A2F8F",
    bg: "#E8E9F9",
    img: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const targets = section.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = Number(el.dataset.delay ?? 0);
            setTimeout(() => el.classList.add("visible"), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-28 px-6 lg:px-10" style={{ backgroundColor: "#FAF7F2" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal mb-16 max-w-2xl" data-delay="0">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: "#C4714B", fontFamily: "'Montserrat', sans-serif" }}
          >
            The Ethos
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight mb-4"
            style={{ color: "#1A3A2A", fontFamily: "'Lora', serif" }}
          >
            Grown with purpose,
            <br />
            shared with care.
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: "#6B6B6B", fontFamily: "'Inter', sans-serif" }}>
            Three principles guide everything we do — from how we treat the soil to how we treat our neighbours.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {principles.map(({ icon: Icon, title, body, accent, bg, img }, i) => (
            <div
              key={title}
              className="reveal group rounded-3xl overflow-hidden flex flex-col"
              data-delay={i * 120}
              style={{ border: "1px solid #E8E0D8", transition: "box-shadow 0.4s ease" }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to top, ${accent}cc 0%, transparent 55%)` }}
                />
                <div
                  className="absolute bottom-4 left-4 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: bg }}
                >
                  <Icon size={18} style={{ color: accent }} />
                </div>
              </div>

              {/* Text */}
              <div className="p-7 flex flex-col flex-1" style={{ backgroundColor: "#ffffff" }}>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ fontFamily: "'Lora', serif", color: "#1A3A2A" }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "#6B6B6B", fontFamily: "'Inter', sans-serif" }}
                >
                  {body}
                </p>
                <button
                  className="mt-6 self-start text-xs font-semibold tracking-wide uppercase pb-0.5"
                  style={{
                    color: accent,
                    borderBottom: `2px solid ${accent}`,
                    fontFamily: "'Montserrat', sans-serif",
                    background: "none",
                  }}
                >
                  Learn more →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quote strip */}
        <div className="mt-12 rounded-3xl overflow-hidden relative h-64 md:h-80">
          <img
            src="/banners/Way-1.png"
            alt="Mehwa Farms"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: "rgba(26,58,42,0.55)" }}
          >
            <p
              className="text-white text-2xl md:text-3xl font-bold text-center max-w-xl px-4"
              style={{ fontFamily: "'Lora', serif" }}
            >
              &ldquo;The land gives; we listen.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
