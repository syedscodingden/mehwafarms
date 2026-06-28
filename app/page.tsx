"use client";

import dynamic from "next/dynamic";

const Navbar           = dynamic(() => import("@/components/Navbar"),           { ssr: false });
const Hero             = dynamic(() => import("@/components/Hero"),             { ssr: false });
const About            = dynamic(() => import("@/components/About"),            { ssr: false });
const Produce           = dynamic(() => import("@/components/Produce"),           { ssr: false });
const HarvestHighlights = dynamic(() => import("@/components/HarvestHighlights"), { ssr: false });
const FarmToTable      = dynamic(() => import("@/components/FarmToTable"),      { ssr: false });
const VisitUs          = dynamic(() => import("@/components/VisitUs"),          { ssr: false });
const Footer           = dynamic(() => import("@/components/Footer"),           { ssr: false });

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Produce />
      <About />
      <HarvestHighlights />
      <FarmToTable />
      <VisitUs />
      <Footer />
    </main>
  );
}
