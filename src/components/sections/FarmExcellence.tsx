"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function FarmExcellence() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on client
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    // GSAP Timeline to scroll the horizontal panels
    const pin = gsap.to(scrollerRef.current, {
      x: () => -(scrollerRef.current?.scrollWidth ?? 0) + window.innerWidth,
      ease: "none",
      scrollTrigger: {
        trigger: triggerRef.current,
        pin: true,
        scrub: 0.8,
        start: "top top",
        end: () => `+=${scrollerRef.current?.scrollWidth ?? 2000}`,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      pin.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={triggerRef} className="relative w-full overflow-hidden bg-[#EBF8F3] text-[#0B513D]">
      {/* Scrollable Horizontal wrapper */}
      <div
        ref={scrollerRef}
        className="flex h-screen w-[300vw] flex-row items-center relative z-10 select-none"
      >
        
        {/* PANEL 1: PRECISION CULTIVATION */}
        <div className="w-screen h-screen flex-shrink-0 flex items-center justify-center px-6 md:px-20 relative border-r border-[#0B513D]/5">
          <div className="max-w-5xl w-full glass-mint p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center border border-[#0B513D]/20">
            
            {/* Editorial Text Column */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-display font-light text-[#0B513D]/30">01</span>
                <div className="h-[1px] w-12 bg-[#0B513D]/20" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0B513D]">Orchard Engineering</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-[#0B513D] uppercase leading-none">
                PRECISION<br />CULTIVATION
              </h2>
              
              <p className="mt-6 text-xs text-[#0B513D]/80 leading-relaxed tracking-widest max-w-md font-light">
                Our trees are monitored by specialized IoT ground sensors tracking sap-flow velocity and nutrient absorption in real-time. We cultivate in isolated volcanic micro-climates, isolating each row for absolute control.
              </p>

              {/* Live Telemetry Mockup */}
              <div className="mt-8 w-full border border-[#0B513D]/15 bg-[#0B513D]/[0.03] px-6 py-4 rounded-xl flex gap-8 text-[9px] uppercase font-mono tracking-widest text-[#0B513D]/80">
                <div>
                  <span className="block opacity-60">Sensor Net</span>
                  <span className="block text-[#0B513D] font-bold mt-1">Active (99.8%)</span>
                </div>
                <div>
                  <span className="block opacity-60">Soil Moisture</span>
                  <span className="block text-[#0B513D] font-semibold mt-1">42.8 Centibars</span>
                </div>
                <div>
                  <span className="block opacity-60">Solar Index</span>
                  <span className="block text-[#0B513D] font-semibold mt-1">4.2 kW/m²</span>
                </div>
              </div>
            </div>

            {/* SVG Schematic Column */}
            <div className="hidden md:flex justify-center items-center">
              <svg className="w-80 h-80 text-[#0B513D]/25" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.4">
                <circle cx="50" cy="50" r="40" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="25" />
                <path d="M50 10 V90 M10 50 H90" strokeWidth="0.2" />
                <rect x="42" y="42" width="16" height="16" strokeDasharray="1 1" />
                <circle cx="50" cy="50" r="2" fill="currentColor" className="animate-pulse" />
                <circle cx="35" cy="35" r="1.5" fill="currentColor" />
                <circle cx="65" cy="65" r="1.5" fill="currentColor" />
                <path d="M50 25 L58 35 M50 75 L42 65" />
                <text x="50" y="8" textAnchor="middle" fontSize="3" fill="currentColor" letterSpacing="0.2">TOPOGRAPHY GRID</text>
              </svg>
            </div>
          </div>
        </div>

        {/* PANEL 2: SUSTAINABLE IRRIGATION */}
        <div className="w-screen h-screen flex-shrink-0 flex items-center justify-center px-6 md:px-20 relative border-r border-[#0B513D]/5">
          <div className="max-w-5xl w-full glass-mint p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center border border-[#0B513D]/20">
            
            {/* SVG Schematic Column */}
            <div className="hidden md:flex justify-center items-center order-2 md:order-1">
              <svg className="w-80 h-80 text-[#0B513D]/25" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.4">
                <path d="M20 50 Q50 20 80 50 T20 50" strokeDasharray="2 2" />
                <circle cx="50" cy="42" r="15" />
                <path d="M50 27 V57" />
                <circle cx="50" cy="27" r="1" fill="currentColor" />
                <circle cx="50" cy="57" r="1" fill="currentColor" />
                <circle cx="35" cy="42" r="1" fill="currentColor" />
                <circle cx="65" cy="42" r="1" fill="currentColor" />
                <path d="M20 50 H80" strokeWidth="0.2" />
                <path d="M30 50 L50 42 L70 50" />
                <text x="50" y="90" textAnchor="middle" fontSize="3" fill="currentColor" letterSpacing="0.2">HYDRO DYNAMICS</text>
              </svg>
            </div>

            {/* Editorial Text Column */}
            <div className="flex flex-col items-start order-1 md:order-2">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-display font-light text-[#0B513D]/30">02</span>
                <div className="h-[1px] w-12 bg-[#0B513D]/20" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0B513D]">Resource Cycle</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-[#0B513D] uppercase leading-none">
                SUSTAINABLE<br />IRRIGATION
              </h2>
              
              <p className="mt-6 text-xs text-[#0B513D]/80 leading-relaxed tracking-widest max-w-md font-light">
                Water is mineral-infused with volcanic sediment and recirculated via a computerized subsurface micro-drip network. This allows us to supply moisture directly to root systems, eliminating evaporation waste completely.
              </p>

              {/* Live Telemetry Mockup */}
              <div className="mt-8 w-full border border-[#0B513D]/15 bg-[#0B513D]/[0.03] px-6 py-4 rounded-xl flex gap-8 text-[9px] uppercase font-mono tracking-widest text-[#0B513D]/80">
                <div>
                  <span className="block opacity-60">Flow Mode</span>
                  <span className="block text-[#0B513D] font-bold mt-1">Subsurface Drip</span>
                </div>
                <div>
                  <span className="block opacity-60">Infusion Ratio</span>
                  <span className="block text-[#0B513D] font-semibold mt-1">1:25 Volcanic Ash</span>
                </div>
                <div>
                  <span className="block opacity-60">Water Save</span>
                  <span className="block text-[#0B513D] font-semibold mt-1">94.6% vs Standard</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 3: SURGICAL HARVESTING */}
        <div className="w-screen h-screen flex-shrink-0 flex items-center justify-center px-6 md:px-20 relative">
          <div className="max-w-5xl w-full glass-mint p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center border border-[#0B513D]/20">
            
            {/* Editorial Text Column */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-display font-light text-[#0B513D]/30">03</span>
                <div className="h-[1px] w-12 bg-[#0B513D]/20" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0B513D]">Quality Shield</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-[#0B513D] uppercase leading-none">
                SURGICAL<br />HARVESTING
              </h2>
              
              <p className="mt-6 text-xs text-[#0B513D]/80 leading-relaxed tracking-widest max-w-md font-light">
                No machines. Every single Pomegranate and Dragon Fruit is hand-checked, hand-picked, and placed into insulated thermal crates within 15 minutes of cutting. This halts environmental stress and seals fruit vitality.
              </p>

              {/* Live Telemetry Mockup */}
              <div className="mt-8 w-full border border-[#0B513D]/15 bg-[#0B513D]/[0.03] px-6 py-4 rounded-xl flex gap-8 text-[9px] uppercase font-mono tracking-widest text-[#0B513D]/80">
                <div>
                  <span className="block opacity-60">Harvest Speed</span>
                  <span className="block text-[#0B513D] font-bold mt-1">Pure Manual</span>
                </div>
                <div>
                  <span className="block opacity-60">Thermal Transit</span>
                  <span className="block text-[#0B513D] font-semibold mt-1">&lt; 15 mins to Shield</span>
                </div>
                <div>
                  <span className="block opacity-60">Crate Temp</span>
                  <span className="block text-[#0B513D] font-semibold mt-1">5.0&deg;C Stabilized</span>
                </div>
              </div>
            </div>

            {/* SVG Schematic Column */}
            <div className="hidden md:flex justify-center items-center">
              <svg className="w-80 h-80 text-[#0B513D]/25" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.4">
                <rect x="25" y="25" width="50" height="50" rx="4" />
                <path d="M25 35 H75 M25 65 H75 M50 25 V75" strokeWidth="0.2" />
                <circle cx="50" cy="50" r="10" strokeDasharray="1 1" />
                <path d="M50 45 L50 55 M45 50 L55 50" />
                <circle cx="50" cy="50" r="1.5" fill="currentColor" />
                <text x="50" y="20" textAnchor="middle" fontSize="3" fill="currentColor" letterSpacing="0.2">THERMAL ISOLATION</text>
              </svg>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
