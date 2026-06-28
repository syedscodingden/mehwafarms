"use client";

import { useEffect, useRef } from "react";
import { MapPin, Calendar, Clock, ChevronRight, Phone } from "lucide-react";

const events = [
  {
    date: "SAT 26 APR",
    title: "Morning Farm Walk",
    desc: "A guided 90-minute tour of our seasonal beds. Meet the growers, taste what's ripe.",
    time: "7:00 AM — 8:30 AM",
    spots: "8 spots left",
    accent: "#2D5C3F",
  },
  {
    date: "SUN 4 MAY",
    title: "Kids Planting Day",
    desc: "Children aged 4–12 learn to sow seeds, water, and observe the life cycle of a plant.",
    time: "10:00 AM — 12:00 PM",
    spots: "12 spots left",
    accent: "#C4714B",
  },
  {
    date: "SAT 17 MAY",
    title: "Harvest Table Dinner",
    desc: "An outdoor long-table dinner celebrating the season with our chef partner, Al Rawabi.",
    time: "6:30 PM — 9:30 PM",
    spots: "4 spots left",
    accent: "#7A5AF8",
  },
];

export default function VisitUs() {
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
      { threshold: 0.1 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="visit" ref={sectionRef} className="py-28 px-6 lg:px-10" style={{ backgroundColor: "#FAF7F2" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal mb-16" data-delay="0">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: "#C4714B", fontFamily: "'Montserrat', sans-serif" }}
          >
            Visit Us
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight"
            style={{ color: "#1A3A2A", fontFamily: "'Lora', serif" }}
          >
            Come see where
            <br />
            your food is born.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map + info */}
          <div className="reveal flex flex-col gap-5" data-delay="100">
            <div
              className="rounded-3xl overflow-hidden relative"
              style={{ height: "288px", backgroundColor: "#D4EDD9", border: "1px solid rgba(168,213,181,0.4)" }}
            >
              <img
                src="/banners/Lawn-2.png"
                alt="Mehwa Farms"
                className="w-full h-full object-cover"
                style={{ opacity: 0.6 }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="flex items-center gap-3 rounded-2xl px-5 py-3"
                  style={{ backgroundColor: "#ffffff", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#2D5C3F" }}
                  >
                    <MapPin size={16} color="#ffffff" />
                  </div>
                  <div>
                    <p
                      className="text-xs font-bold"
                      style={{ color: "#1A3A2A", fontFamily: "'Montserrat', sans-serif" }}
                    >
                      Mehwa Farms
                    </p>
                    <p
                      style={{ color: "#6B6B6B", fontSize: "10px", fontFamily: "'Inter', sans-serif" }}
                    >
                      Yelkaguda, Telangana
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: MapPin,  label: "Location",   value: "Yelkaguda, Telangana 501504" },
                { icon: Clock,   label: "Farm Hours", value: "Daily · Open till 7 PM" },
                { icon: Phone,   label: "Phone",      value: "095502 81533" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl p-5"
                  style={{ backgroundColor: "#ffffff", border: "1px solid #E8E0D8" }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center mb-3"
                    style={{ backgroundColor: "#D4EDD9" }}
                  >
                    <Icon size={14} color="#2D5C3F" />
                  </div>
                  <p
                    className="mb-1"
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "#ABABAB",
                      fontFamily: "'Montserrat', sans-serif",
                    }}
                  >
                    {label}
                  </p>
                  <p
                    className="text-sm font-medium"
                    style={{ color: "#1A3A2A", fontFamily: "'Inter', sans-serif" }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="https://www.google.com/maps/dir//MEHWA+FARMS,+Yelkaguda,+Telangana+501504/@17.4030848,78.4007168,13z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bcbeb2bc8988075:0x6bc0ddb5a0c24f96!2m2!1d78.2280307!2d17.3578294?entry=ttu&g_ep=EgoyMDI2MDQxOS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-white active:scale-95 transition-transform"
              style={{ backgroundColor: "#1A3A2A", fontFamily: "'Montserrat', sans-serif", textDecoration: "none" }}
            >
              <MapPin size={14} />
              Get Directions
            </a>
          </div>

          {/* Events */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={16} color="#2D5C3F" />
              <span
                className="text-sm font-semibold"
                style={{ color: "#1A3A2A", fontFamily: "'Montserrat', sans-serif" }}
              >
                Upcoming Events
              </span>
            </div>

            {events.map(({ date, title, desc, time, spots, accent }, i) => (
              <div
                key={title}
                className="reveal group rounded-2xl p-6 cursor-pointer"
                data-delay={150 + i * 100}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #E8E0D8",
                  transition: "box-shadow 0.3s ease, transform 0.3s ease",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span
                      className="block mb-2"
                      style={{
                        color: accent,
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        fontFamily: "'Montserrat', sans-serif",
                      }}
                    >
                      {date}
                    </span>
                    <h3
                      className="text-lg font-bold mb-1"
                      style={{ color: "#1A3A2A", fontFamily: "'Lora', serif" }}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed mb-3"
                      style={{ color: "#6B6B6B", fontFamily: "'Inter', sans-serif" }}
                    >
                      {desc}
                    </p>
                    <div className="flex items-center gap-4" style={{ fontSize: "11px", color: "#ABABAB", fontFamily: "'Inter', sans-serif" }}>
                      <span className="flex items-center gap-1">
                        <Clock size={10} /> {time}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: `${accent}18`,
                          color: accent,
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "10px",
                        }}
                      >
                        {spots}
                      </span>
                    </div>
                  </div>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${accent}18` }}
                  >
                    <ChevronRight size={16} style={{ color: accent }} />
                  </div>
                </div>
              </div>
            ))}

            <button
              className="self-start px-7 py-3 rounded-full text-sm font-semibold active:scale-95 transition-transform"
              style={{
                color: "#2D5C3F",
                border: "2px solid #2D5C3F",
                backgroundColor: "transparent",
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              View All Events →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
