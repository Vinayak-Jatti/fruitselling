"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface ProductDiscoveryProps {
  activeFruit: "dragonfruit" | "pomegranate" | "none";
  onChangeFruit: (fruit: "dragonfruit" | "pomegranate" | "none") => void;
}

export default function ProductDiscovery({ activeFruit, onChangeFruit }: ProductDiscoveryProps) {
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);

  const handleMouseEnter = (side: "left" | "right") => {
    setHoveredSide(side);
    onChangeFruit(side === "left" ? "dragonfruit" : "pomegranate");
  };

  const handleMouseLeave = () => {
    setHoveredSide(null);
    onChangeFruit("none");
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-center py-20 px-6 md:px-16 z-10 overflow-hidden select-none bg-[#1B0206] text-white">
      {/* Editorial Title Header */}
      <div className="max-w-6xl mx-auto w-full mb-12 flex flex-col items-start relative z-10 pointer-events-none">
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-3">
          Product Discovery
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-white uppercase">
          THE DUALITY OF TASTE
        </h2>
        <p className="mt-3 text-xs text-white/50 tracking-wider max-w-md">
          Explore the contrasting profiles of our exclusive crop selections. Click or hover to reveal technical export profiles.
        </p>
      </div>

      {/* Main Split Interface */}
      <div className="max-w-6xl mx-auto w-full h-[65vh] md:h-[55vh] flex flex-col md:flex-row gap-6 relative z-10">
        
        {/* LEFT PANEL: PITAYA */}
        <div
          onMouseEnter={() => handleMouseEnter("left")}
          onMouseLeave={handleMouseLeave}
          onClick={() => onChangeFruit("dragonfruit")}
          className={`relative h-1/2 md:h-full transition-all duration-700 ease-out p-6 md:p-8 flex flex-col justify-between cursor-pointer rounded-3xl ${
            hoveredSide === "left"
              ? "md:w-[62%] bg-white border-[#ff3d81]/50 shadow-[0_20px_50px_rgba(255,61,129,0.1)] scale-[1.01]"
              : hoveredSide === "right"
              ? "md:w-[38%] opacity-40 scale-[0.98] bg-white/40 border-white/10"
              : "md:w-1/2 bg-white/80 border-white/40 shadow-sm"
          }`}
        >
          {/* Subtle Ambient Hover Glow */}
          <div
            className={`absolute inset-0 bg-radial-gradient from-pitaya/10 via-transparent to-transparent pointer-events-none transition-opacity duration-700 rounded-3xl ${
              hoveredSide === "left" ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background: "radial-gradient(circle at 30% 30%, rgba(255, 61, 129, 0.08) 0%, transparent 70%)"
            }}
          />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a6294d] opacity-100">
                01 &middot; Pitaya
              </span>
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#a6294d] border border-[#ff3d81]/30 px-2 py-0.5 rounded-lg bg-[#ff3d81]/10">
                Grade AAA
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight uppercase text-neutral-900">
              Hylocereus Undatus
            </h3>
            <span className="block mt-1 text-[11px] font-mono tracking-widest text-neutral-600 italic">
              Moonlit Queen of the Volcanic Slopes
            </span>
          </div>

          <div className="transition-all duration-500 delay-100">
            {/* Extended Detail Cards (visible when active/hovered) */}
            <div
              className={`grid grid-cols-2 gap-4 mt-6 border-t border-neutral-200 pt-6 transition-all duration-500 ${
                hoveredSide === "left" || activeFruit === "dragonfruit"
                  ? "opacity-100 translate-y-0"
                  : "md:opacity-0 md:translate-y-4 md:pointer-events-none"
              }`}
            >
              <div className="bg-[#ff3d81]/5 border border-[#ff3d81]/15 p-3 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#a6294d] block">Flavor profile</span>
                <span className="text-[11px] font-semibold mt-1 block text-neutral-900">Sweet, crisp. Pear & melon.</span>
              </div>
              <div className="bg-[#ff3d81]/5 border border-[#ff3d81]/15 p-3 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#a6294d] block">Brix scale</span>
                <span className="text-[11px] text-[#8c6517] font-bold mt-1 block">12&deg; &ndash; 14&deg; (High Sweet)</span>
              </div>
              <div className="bg-[#ff3d81]/5 border border-[#ff3d81]/15 p-3 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#a6294d] block">Harvest criteria</span>
                <span className="text-[11px] font-semibold mt-1 block text-neutral-900">Hand-picked under moonlight.</span>
              </div>
              <div className="bg-[#ff3d81]/5 border border-[#ff3d81]/15 p-3 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#a6294d] block">Weight Class</span>
                <span className="text-[11px] font-semibold mt-1 block text-neutral-900">450g &ndash; 650g per unit</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: POMEGRANATE */}
        <div
          onMouseEnter={() => handleMouseEnter("right")}
          onMouseLeave={handleMouseLeave}
          onClick={() => onChangeFruit("pomegranate")}
          className={`relative h-1/2 md:h-full transition-all duration-700 ease-out p-6 md:p-8 flex flex-col justify-between cursor-pointer rounded-3xl ${
            hoveredSide === "right"
              ? "md:w-[62%] bg-white border-[#b11226]/50 shadow-[0_20px_50px_rgba(177,18,38,0.1)] scale-[1.01]"
              : hoveredSide === "left"
              ? "md:w-[38%] opacity-40 scale-[0.98] bg-white/40 border-white/10"
              : "md:w-1/2 bg-white/80 border-white/40 shadow-sm"
          }`}
        >
          {/* Subtle Ambient Hover Glow */}
          <div
            className={`absolute inset-0 bg-radial-gradient from-garnet/10 via-transparent to-transparent pointer-events-none transition-opacity duration-700 rounded-3xl ${
              hoveredSide === "right" ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background: "radial-gradient(circle at 70% 30%, rgba(177, 18, 38, 0.08) 0%, transparent 70%)"
            }}
          />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#b11226] opacity-100">
                02 &middot; Granatum
              </span>
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#b11226] border border-[#b11226]/30 px-2 py-0.5 rounded-lg bg-[#b11226]/10">
                Grade AAA
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight uppercase text-neutral-900">
              Punica Granatum
            </h3>
            <span className="block mt-1 text-[11px] font-mono tracking-widest text-neutral-600 italic">
              Sun-Cured Gems of the Arid Valley
            </span>
          </div>

          <div className="transition-all duration-500 delay-100">
            {/* Extended Detail Cards (visible when active/hovered) */}
            <div
              className={`grid grid-cols-2 gap-4 mt-6 border-t border-neutral-200 pt-6 transition-all duration-500 ${
                hoveredSide === "right" || activeFruit === "pomegranate"
                  ? "opacity-100 translate-y-0"
                  : "md:opacity-0 md:translate-y-4 md:pointer-events-none"
              }`}
            >
              <div className="bg-[#b11226]/5 border border-[#b11226]/15 p-3 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#b11226] block">Flavor profile</span>
                <span className="text-[11px] font-semibold mt-1 block text-neutral-900">Rich, tart. Deep tannin finish.</span>
              </div>
              <div className="bg-[#b11226]/5 border border-[#b11226]/15 p-3 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#b11226] block">Aril juiciness</span>
                <span className="text-[11px] text-[#8c6517] font-bold mt-1 block">85%+ Extract ratio</span>
              </div>
              <div className="bg-[#b11226]/5 border border-[#b11226]/15 p-3 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#b11226] block">Sun exposure</span>
                <span className="text-[11px] font-semibold mt-1 block text-neutral-900">220+ days of intense curing.</span>
              </div>
              <div className="bg-[#b11226]/5 border border-[#b11226]/15 p-3 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#b11226] block">Rind density</span>
                <span className="text-[11px] font-semibold mt-1 block text-neutral-900">Optimized for logistics transit.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
