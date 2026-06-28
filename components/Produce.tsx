"use client";

import { useEffect, useRef } from "react";

const MANGOES = [
  { name: "Himayat",  desc: "The regal variety — deep amber flesh with a rich, honeyed sweetness." },
  { name: "Benishan", desc: "Velvety smooth texture and a full-bodied tropical aroma." },
  { name: "Totapuri", desc: "Firm, mildly tangy, prized for its distinctive elongated form." },
  { name: "Rasal",    desc: "Intensely fragrant and juicy — a summer favourite for generations." },
  { name: "Dasheri",  desc: "The aromatic classic; thin-skinned with delicate floral notes." },
  { name: "Kesar",    desc: "Saffron-hued flesh with a gentle sweetness and floral finish." },
];

const OTHER_PRODUCE = [
  { name: "Papaya",        image: "/fruits/papaya.jpg",      detail: "Harvested year-round — sweet, buttery, and full of natural enzymes." },
  { name: "Sapodilla",     image: "/fruits/sapodilla.jpg",   detail: "A late-season gem with caramel-brown flesh and a malty sweetness." },
  { name: "Mulberry",      image: "/fruits/mulberry.jpg",    detail: "Tender spring clusters, deep purple and bursting with tartness." },
  { name: "Indian Jujube", image: "/fruits/jujube.jpg",      detail: "Crisp winter fruit, naturally rich in vitamin C and antioxidants." },
  { name: "Guava",         image: "/fruits/guava.jpg",       detail: "An all-season favourite — fragrant, seedy, and brilliantly fresh." },
  { name: "Sweet Lime",    image: "/fruits/sweet-lime.jpg",  detail: "Citrus season staple; mild, juicy, and effortlessly refreshing." },
  { name: "Coconut",       image: "/fruits/coconut.jpg",     detail: "Tall palms lining the farm — tender water and rich white flesh." },
];

export default function Produce() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = parseInt(el.dataset.delay ?? "0");
          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }, delay);
          observer.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );

    const els = sectionRef.current?.querySelectorAll("[data-reveal]");
    els?.forEach((el) => {
      const h = el as HTMLElement;
      h.style.opacity = "0";
      h.style.transform = "translateY(28px)";
      h.style.transition = "opacity 0.75s ease, transform 0.75s ease";
      observer.observe(h);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="produce"
      style={{ backgroundColor: "#FAF7F2", padding: "96px 0 88px" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Section header */}
        <div data-reveal data-delay="0" style={{ marginBottom: "72px" }}>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#7BAE8C",
              marginBottom: "14px",
            }}
          >
            From Our Groves
          </p>
          <h2
            style={{
              fontFamily: "'Lora', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "#1A3A2A",
              lineHeight: 1.2,
              margin: "0 0 18px",
            }}
          >
            Grown with Intention
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.95rem",
              color: "#6B6B6B",
              maxWidth: "520px",
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            From rare mango varieties to tropical gems — every fruit on the farm
            is cultivated with patience, generational knowledge, and deep respect
            for the land.
          </p>
        </div>

        {/* Mango varieties */}
        <div style={{ marginBottom: "64px" }}>
          {/* Subsection label */}
          <div
            data-reveal
            data-delay="80"
            style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "32px" }}
          >
            <span
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "1.2rem",
                fontWeight: 600,
                color: "#C4714B",
                whiteSpace: "nowrap",
              }}
            >
              Mango Varieties
            </span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#E8E0D8" }} />
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#ABABAB",
                whiteSpace: "nowrap",
              }}
            >
              6 Varieties
            </span>
          </div>

          {/* Cards */}
          <div className="mango-grid">
            {MANGOES.map(({ name, desc }, i) => (
              <div
                key={name}
                data-reveal
                data-delay={`${160 + i * 70}`}
                style={{
                  flex: "0 0 auto",
                  width: "clamp(200px, 60vw, 100%)",
                  scrollSnapAlign: "start",
                  backgroundColor: "#ffffff",
                  border: "1px solid #EDE6DC",
                  borderRadius: "18px",
                  padding: "32px 28px",
                  position: "relative",
                  overflow: "hidden",
                  boxSizing: "border-box",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 56px rgba(26,58,42,0.10)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Terracotta accent stripe */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: "linear-gradient(90deg, #C4714B, #E8A882)",
                  }}
                />

                {/* Index */}
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#ABABAB",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Name */}
                <h3
                  style={{
                    fontFamily: "'Lora', serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#1A3A2A",
                    margin: "10px 0 10px",
                    lineHeight: 1.2,
                  }}
                >
                  {name}
                </h3>

                {/* Desc */}
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.8rem",
                    color: "#6B6B6B",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Other produce */}
        <div data-reveal data-delay="200">
          {/* Subsection label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "1.2rem",
                fontWeight: 600,
                color: "#2D5C3F",
                whiteSpace: "nowrap",
              }}
            >
              Also in Our Groves
            </span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#E8E0D8" }} />
          </div>

          {/* Flip cards */}
          <div className="produce-grid">
            {OTHER_PRODUCE.map(({ name, image, detail }, i) => (
              <div
                key={name}
                data-reveal
                data-delay={`${260 + i * 60}`}
                style={{ perspective: "1000px", height: "170px" }}
                onMouseEnter={(e) => {
                  const inner = e.currentTarget.children[0] as HTMLElement;
                  inner.style.transform = "rotateY(180deg)";
                }}
                onMouseLeave={(e) => {
                  const inner = e.currentTarget.children[0] as HTMLElement;
                  inner.style.transform = "rotateY(0deg)";
                }}
              >
                {/* Rotating inner */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    transformStyle: "preserve-3d",
                    transition: "transform 0.65s cubic-bezier(0.4,0.2,0.2,1)",
                  }}
                >
                  {/* Front face — image with gradient overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      borderRadius: "18px",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      border: "1px solid #EDE6DC",
                    }}
                  >
                    {/* Fruit image */}
                    <img
                      src={image}
                      alt={name}
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    {/* Gradient overlay */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(10,28,18,0.88) 0%, rgba(10,28,18,0.2) 55%, transparent 100%)",
                      }}
                    />
                    {/* Text */}
                    <div style={{ position: "relative", zIndex: 1, padding: "14px 16px" }}>
                      <p
                        style={{
                          fontFamily: "'Lora', serif",
                          fontSize: "1rem",
                          fontWeight: 700,
                          color: "#ffffff",
                          margin: "0 0 4px",
                        }}
                      >
                        {name}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "8px",
                          fontWeight: 700,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: "rgba(255,255,255,0.45)",
                          margin: 0,
                        }}
                      >
                        Hover to explore
                      </p>
                    </div>
                  </div>

                  {/* Back face */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      backgroundColor: "#1A3A2A",
                      borderRadius: "18px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      padding: "24px 20px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: "8.5px",
                        fontWeight: 700,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "#7BAE8C",
                      }}
                    >
                      In Our Groves
                    </span>
                    <span
                      style={{
                        fontFamily: "'Lora', serif",
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        color: "#ffffff",
                        textAlign: "center",
                      }}
                    >
                      {name}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.75rem",
                        color: "rgba(255,255,255,0.62)",
                        textAlign: "center",
                        lineHeight: 1.6,
                      }}
                    >
                      {detail}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
