"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";

const BANNERS = [
  "/banners/Mangrove-1.png",
  "/banners/Way-1.png",
  "/banners/Lawn-2.png",
  "/banners/Lawn-2-2.png",
];

const SLIDE_INTERVAL = 3000;

const stats = [
  { value: "12+",  label: "Years Farming" },
  { value: "40+",  label: "Seasonal Varieties" },
  { value: "100%", label: "No Synthetic Inputs" },
];

export default function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef   = useRef<HTMLParagraphElement>(null);
  const ctaRef   = useRef<HTMLDivElement>(null);

  const [current, setCurrent] = useState(0);
  const [prev, setPrev]       = useState<number | null>(null);
  const fadingRef = useRef(false);
  const timerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = (index: number) => {
    if (fadingRef.current) return;
    fadingRef.current = true;
    setPrev(current);
    setCurrent(index);
    setTimeout(() => { setPrev(null); fadingRef.current = false; }, 900);
  };

  const next = () => goTo((current + 1) % BANNERS.length);
  const back = () => goTo((current - 1 + BANNERS.length) % BANNERS.length);

  // Auto-advance
  useEffect(() => {
    timerRef.current = setTimeout(next, SLIDE_INTERVAL);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps

  // Entrance animations
  useEffect(() => {
    const els: (HTMLElement | null)[] = [badgeRef.current, titleRef.current, subRef.current, ctaRef.current];
    els.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(32px)";
      setTimeout(() => {
        if (!el) return;
        el.style.transition = "opacity 0.9s ease, transform 0.9s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 200 + i * 180);
    });
  }, []);

  const scrollToAbout = () => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
    <section
      className="relative flex flex-col overflow-hidden"
      style={{ minHeight: "100vh", backgroundColor: "#1A3A2A", position: "relative" }}
    >
      {/* Slideshow layers */}
      {BANNERS.map((src, i) => {
        const isActive = i === current;
        const isPrev   = i === prev;
        if (!isActive && !isPrev) return null;
        return (
          <div
            key={src}
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${src}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: isActive ? 0.7 : 0,
              transition: "opacity 0.9s ease",
            }}
          />
        );
      })}

      {/* Colour gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(45,92,63,0.25) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(196,113,75,0.1) 0%, transparent 50%)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          opacity: 0.04,
        }}
      />

      {/* Content */}
      <div
        className="hero-content relative max-w-7xl mx-auto px-6 lg:px-10 w-full"
      >
        <div style={{ maxWidth: "620px" }}>
          {/* Title */}
          <h1
            ref={titleRef}
            className="font-bold tracking-tight mb-3"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#ffffff",
              lineHeight: 1.15,
              textShadow: "0 2px 16px rgba(0,0,0,0.5)",
            }}
          >
            Nurturing Our Roots,{" "}
            <span style={{ color: "#A8D5B5" }}>Inspired by</span>{" "}
            <span style={{ color: "#E8A882" }}>Nature.</span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subRef}
            className="mb-6"
            style={{
              fontSize: "0.95rem",
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.6,
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              textShadow: "0 1px 8px rgba(0,0,0,0.55)",
            }}
          >
            Cultivating sun-ripened mangoes and a sanctuary of diverse flora.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-3 items-center">
            <button
              onClick={scrollToAbout}
              className="px-6 py-3 rounded-full text-sm font-semibold active:scale-95 transition-transform"
              style={{ backgroundColor: "#A8D5B5", color: "#1A3A2A", fontFamily: "'Montserrat', sans-serif", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }}
            >
              Explore Our Story
            </button>
            <button
              onClick={() => document.querySelector("#harvest")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3 rounded-full text-sm font-semibold active:scale-95 transition-transform"
              style={{ color: "#ffffff", border: "1px solid rgba(255,255,255,0.6)", backgroundColor: "transparent", fontFamily: "'Montserrat', sans-serif", textShadow: "0 1px 6px rgba(0,0,0,0.4)" }}
            >
              View This Season
            </button>
          </div>
        </div>
      </div>

      {/* Bottom controls bar — dots + arrows grouped at the very bottom */}
      <div
        className="absolute w-full px-8"
        style={{ bottom: "24px", display: "flex", alignItems: "center" }}
      >
        {/* Dots — absolutely centred */}
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: "8px" }}>
          {BANNERS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                width: i === current ? "22px" : "6px",
                height: "6px",
                borderRadius: "9999px",
                backgroundColor: i === current ? "#A8D5B5" : "rgba(255,255,255,0.35)",
                border: "none",
                cursor: "pointer",
                transition: "width 0.3s ease, background-color 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>

        {/* Both arrows — right */}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "8px" }}>
          <button
            onClick={back}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ border: "1px solid rgba(255,255,255,0.25)", backgroundColor: "rgba(0,0,0,0.25)", color: "rgba(255,255,255,0.75)" }}
            aria-label="Previous slide"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={next}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ border: "1px solid rgba(255,255,255,0.25)", backgroundColor: "rgba(0,0,0,0.25)", color: "rgba(255,255,255,0.75)" }}
            aria-label="Next slide"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={scrollToAbout}
        className="absolute flex flex-col items-center gap-1"
        style={{ bottom: "60px", left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer" }}
        aria-label="Scroll down"
      >
        <span style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "'Montserrat', sans-serif" }}>
          Scroll
        </span>
        <ArrowDown size={14} className="animate-bounce" />
      </button>
    </section>

    {/* Stats strip */}
    <div style={{ backgroundColor: "#F5F0E8", borderBottom: "1px solid #E8E0D8" }}>
      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "stretch",
        }}
      >
        {stats.map(({ value, label }, i) => (
          <div
            key={label}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "22px 16px",
              position: "relative",
            }}
          >
            {/* Separator line between items */}
            {i > 0 && (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "1px",
                  height: "40px",
                  backgroundColor: "#DDD5C8",
                }}
              />
            )}

            {/* Value */}
            <span
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "clamp(1.25rem, 2.5vw, 1.6rem)",
                fontWeight: 700,
                color: "#1A3A2A",
                lineHeight: 1,
                marginBottom: "7px",
              }}
            >
              {value}
            </span>

            {/* Accent line */}
            <span
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                borderRadius: "2px",
                backgroundColor: "#C4714B",
                marginBottom: "7px",
              }}
            />

            {/* Label */}
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "8.5px",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#7BAE8C",
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
