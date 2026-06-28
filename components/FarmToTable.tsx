"use client";

import { useEffect, useRef } from "react";
import { Tractor, FlaskConical, PackageCheck, Truck, UtensilsCrossed } from "lucide-react";

const steps = [
  {
    icon: Tractor,
    step: "01",
    title: "Soil Preparation",
    desc: "Every season starts months before the first seed. We test, amend, and rest our soil so it's alive with microbes and minerals.",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
    color: "#1A3A2A",
  },
  {
    icon: FlaskConical,
    step: "02",
    title: "Seed to Seedling",
    desc: "Open-pollinated, heirloom seeds. Germinated in our on-site nursery with rainwater and natural light — no synthetic hormones.",
    img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
    color: "#2D5C3F",
  },
  {
    icon: PackageCheck,
    step: "03",
    title: "Harvested & Graded",
    desc: "Picked by hand at peak ripeness. Every piece is graded, tagged with its plot number, and chilled within two hours of harvest.",
    img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80",
    color: "#7BAE8C",
  },
  {
    icon: Truck,
    step: "04",
    title: "Packed & Delivered",
    desc: "Biodegradable packaging, electric delivery vans, and a 48-hour farm-to-door guarantee. Less plastic, less distance, less waste.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    color: "#C4714B",
  },
  {
    icon: UtensilsCrossed,
    step: "05",
    title: "On Your Table",
    desc: "The final step is yours. Season, cook, share. We'll include a recipe card from our chef partner with every weekly box.",
    img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    color: "#E8A882",
  },
];

export default function FarmToTable() {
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
    <section id="journey" ref={sectionRef} className="py-28 px-6 lg:px-10" style={{ backgroundColor: "#1A3A2A" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal mb-16" data-delay="0">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: "#7BAE8C", fontFamily: "'Montserrat', sans-serif" }}
          >
            Farm to Table
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight max-w-xl"
            style={{ color: "#ffffff", fontFamily: "'Lora', serif" }}
          >
            Five steps from{" "}
            <span style={{ color: "#A8D5B5" }}>soil</span> to your{" "}
            <span style={{ color: "#E8A882" }}>plate.</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-0 bottom-0 w-px"
            style={{ left: "calc(50% - 0.5px)", backgroundColor: "rgba(255,255,255,0.08)" }}
          />

          <div className="flex flex-col gap-12">
            {steps.map(({ icon: Icon, step, title, desc, img, color }, i) => {
              const isEven = i % 2 === 0;
              return (
                <div
                  key={step}
                  className="reveal grid lg:grid-cols-2 gap-6 items-center"
                  data-delay={i * 100}
                >
                  {/* Text — swap order on odd rows via CSS order */}
                  <div
                    style={{ order: isEven ? 0 : 1 }}
                    className={isEven ? "lg:pr-16" : "lg:pl-16"}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: color }}
                      >
                        <Icon size={18} color="#ffffff" />
                      </div>
                      <span
                        className="text-xs font-bold tracking-widest uppercase"
                        style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Montserrat', sans-serif" }}
                      >
                        Step {step}
                      </span>
                    </div>
                    <h3
                      className="text-2xl font-bold mb-3"
                      style={{ color: "#ffffff", fontFamily: "'Lora', serif" }}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Inter', sans-serif" }}
                    >
                      {desc}
                    </p>
                  </div>

                  {/* Image */}
                  <div style={{ order: isEven ? 1 : 0 }}>
                    <div className="rounded-2xl overflow-hidden relative" style={{ height: "256px" }}>
                      <img src={img} alt={title} className="w-full h-full object-cover" />
                      <div
                        className="absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                        style={{ backgroundColor: color, fontFamily: "'Lora', serif" }}
                      >
                        {step}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-16 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ border: "1px solid rgba(255,255,255,0.1)", backgroundColor: "rgba(255,255,255,0.05)" }}
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Lora', serif" }}>
              Ready for your first box?
            </h3>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", fontFamily: "'Inter', sans-serif" }}>
              Weekly CSA subscriptions open — cancel any time.
            </p>
          </div>
          <button
            className="px-8 py-4 rounded-full text-sm font-semibold active:scale-95 transition-transform whitespace-nowrap"
            style={{
              color: "#1A3A2A",
              backgroundColor: "#A8D5B5",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Start Your Subscription
          </button>
        </div>
      </div>
    </section>
  );
}
