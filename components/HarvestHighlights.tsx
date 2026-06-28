"use client";

import { useEffect, useRef } from "react";
import { ShoppingBasket, Star } from "lucide-react";

const produce = [
  {
    name: "Sun-Ripened Tomatoes",
    tag: "Peak Season",
    desc: "Grown in open rows, vine-ripened under full sun. Bursting with deep umami sweetness.",
    img: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600&q=80",
    badge: "Featured",
    color: "#C4714B",
  },
  {
    name: "Minty Fresh Berries",
    tag: "Limited Batch",
    desc: "Hand-picked strawberries and blueberries, harvested at first light for peak flavour.",
    img: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&q=80",
    badge: "New",
    color: "#2D5C3F",
  },
  {
    name: "Baby Spinach & Greens",
    tag: "Year-Round",
    desc: "Tender leaves cut fresh daily from our raised beds — no soil bitterness, pure green.",
    img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&q=80",
    badge: null,
    color: "#2D5C3F",
  },
  {
    name: "Heritage Butternut",
    tag: "Autumn Harvest",
    desc: "Slow-grown squash varieties from heirloom seeds saved over four generations.",
    img: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=600&q=80",
    badge: null,
    color: "#C4714B",
  },
  {
    name: "Herb Garden Bundle",
    tag: "Freshly Cut",
    desc: "Basil, thyme, rosemary, and mint — snipped to order, wrapped in biodegradable twine.",
    img: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&q=80",
    badge: "Popular",
    color: "#7BAE8C",
  },
  {
    name: "Rainbow Carrots",
    tag: "Just Dug",
    desc: "Purple, yellow, and orange carrots pulled straight from sandy loam. Earthy and sweet.",
    img: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600&q=80",
    badge: null,
    color: "#C4714B",
  },
];

export default function HarvestHighlights() {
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
      { threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="harvest"
      ref={sectionRef}
      className="py-28 px-6 lg:px-10"
      style={{ backgroundColor: "rgba(242,232,217,0.35)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14" data-delay="0">
          <div>
            <span
              className="text-xs font-semibold tracking-widest uppercase mb-3 block"
              style={{ color: "#2D5C3F", fontFamily: "'Montserrat', sans-serif" }}
            >
              Harvest Highlights
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight"
              style={{ color: "#1A3A2A", fontFamily: "'Lora', serif" }}
            >
              What&apos;s growing
              <br />
              right now.
            </h2>
          </div>
          <p
            className="text-base leading-relaxed max-w-xs md:text-right"
            style={{ color: "#6B6B6B", fontFamily: "'Inter', sans-serif" }}
          >
            Our selection changes every week. Always fresh, always honest.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {produce.map(({ name, tag, desc, img, badge, color }, i) => (
            <div
              key={name}
              className="reveal group rounded-3xl overflow-hidden flex flex-col"
              data-delay={i * 80}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #E8E0D8",
                transition: "box-shadow 0.4s ease, transform 0.4s ease",
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: "224px" }}>
                <img
                  src={img}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span
                    className="px-3 py-1 rounded-full text-white"
                    style={{
                      backgroundColor: color,
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      fontFamily: "'Montserrat', sans-serif",
                    }}
                  >
                    {tag}
                  </span>
                  {badge && (
                    <span
                      className="px-3 py-1 rounded-full flex items-center gap-1"
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#1A3A2A",
                        fontSize: "10px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        fontFamily: "'Montserrat', sans-serif",
                      }}
                    >
                      <Star size={8} fill="#C4714B" color="#C4714B" />
                      {badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "'Lora', serif", color: "#1A3A2A" }}
                >
                  {name}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "#6B6B6B", fontFamily: "'Inter', sans-serif" }}
                >
                  {desc}
                </p>
                <button
                  className="mt-5 self-start flex items-center gap-2 px-5 py-2 rounded-full text-white text-xs font-semibold active:scale-95 transition-transform"
                  style={{
                    backgroundColor: color,
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  <ShoppingBasket size={13} />
                  Add to Basket
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button
            className="px-10 py-4 rounded-full text-sm font-semibold active:scale-95 transition-transform"
            style={{
              color: "#1A3A2A",
              backgroundColor: "#D4EDD9",
              border: "1px solid #A8D5B5",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Browse Full Harvest →
          </button>
        </div>
      </div>
    </section>
  );
}
