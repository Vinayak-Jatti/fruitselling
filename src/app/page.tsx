"use client";

import { useState } from "react";
import Hero from "@/components/sections/Hero";
import ProductDiscovery from "@/components/sections/ProductDiscovery";
import FarmExcellence from "@/components/sections/FarmExcellence";
import HarvestJourney from "@/components/sections/HarvestJourney";
import ExportLogistics from "@/components/sections/ExportLogistics";
import GlobalPresence from "@/components/sections/GlobalPresence";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [activeFruit, setActiveFruit] = useState<"dragonfruit" | "pomegranate" | "none">("none");

  return (
    <main className="relative w-full min-h-screen bg-transparent z-10 selection:bg-gold/30 selection:text-gold overflow-hidden">
      {/* Main UI and Scrolling content */}
      <div className="relative z-10 w-full">
        <section id="hero" className="w-full">
          <Hero />
        </section>
        
        <section id="products" className="w-full">
          <ProductDiscovery activeFruit={activeFruit} onChangeFruit={setActiveFruit} />
        </section>
        
        <section id="orchards" className="w-full">
          <FarmExcellence />
        </section>
        
        <section id="journey" className="w-full">
          <HarvestJourney />
        </section>
        
        <section id="logistics" className="w-full">
          <ExportLogistics />
        </section>
        
        <section id="global" className="w-full">
          <GlobalPresence />
        </section>
        
        <section id="certifications" className="w-full">
          <Certifications />
        </section>
        
        <section id="contact" className="w-full">
          <Contact />
        </section>

        <Footer />
      </div>
    </main>
  );
}
