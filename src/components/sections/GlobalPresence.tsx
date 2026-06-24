"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Market {
  name: string;
  city: string;
  x: number; // SVG coordinates
  y: number;
  hubs: string;
  volume: string;
  transit: string;
}

const markets: Market[] = [
  { name: "New York", city: "New York, US", x: 180, y: 150, hubs: "Manhattan Gourmet Cellars", volume: "8,000 Crates / week", transit: "24h Express Air" },
  { name: "London", city: "London, UK", x: 330, y: 120, hubs: "Harrods & Mayfair Delicatessens", volume: "9,500 Crates / week", transit: "22h Express Air" },
  { name: "Paris", city: "Paris, FR", x: 350, y: 135, hubs: "Rue Saint-Honoré Grocers", volume: "7,000 Crates / week", transit: "20h Express Air" },
  { name: "Dubai", city: "Dubai, UAE", x: 490, y: 200, hubs: "Palace Provisioners & Burj Hubs", volume: "15,000 Crates / week", transit: "12h Dedicated Air" },
  { name: "Singapore", city: "Singapore, SG", x: 610, y: 280, hubs: "Marina Bay Luxury Provisioners", volume: "11,500 Crates / week", transit: "8h Direct Air" },
  { name: "Tokyo", city: "Tokyo, JP", x: 690, y: 160, hubs: "Ginza Boutiques & Premium Emporiums", volume: "12,000 Crates / week", transit: "18h Express Air" },
];

const origin = { name: "Orchards", x: 625, y: 255 }; // Tropical South East Asia base

export default function GlobalPresence() {
  const [activeMarketIdx, setActiveMarketIdx] = useState<number | null>(null);

  const selectedMarket = activeMarketIdx !== null ? markets[activeMarketIdx] : null;

  return (
    <div
      id="global"
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#FFF0F2] text-[#8D253B] z-10 overflow-hidden select-none flex items-center"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#ff3d81]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-[#b11226]/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: List of destinations */}
        <div className="lg:col-span-5 flex flex-col items-start z-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#ff3d81] mb-3">
            Global Presence
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-[#8D253B] uppercase leading-none">
            GLOBAL MARKET<br />DESTINATIONS
          </h2>
          <p className="mt-4 text-xs text-[#8D253B]/75 tracking-wider">
            Highlighting our active export lanes. Hover over the luxury hubs below to inspect shipping logs.
          </p>

          {/* Destinations listing */}
          <div className="mt-10 flex flex-col gap-4 w-full">
            {markets.map((market, idx) => (
              <button
                key={idx}
                onMouseEnter={() => setActiveMarketIdx(idx)}
                onMouseLeave={() => setActiveMarketIdx(null)}
                className={`w-full text-left py-3.5 px-6 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                  activeMarketIdx === idx
                    ? "bg-white border-[#0F2537]/50 pl-8 shadow-md text-[#0F2537] font-semibold"
                    : "bg-white/80 border-white/40 shadow-sm text-[#8D253B] hover:border-[#8D253B]/30 hover:bg-white"
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-[#8D253B] block">{market.city}</span>
                  <span className="text-[9px] uppercase tracking-widest text-[#8D253B]/60 block mt-0.5">{market.hubs}</span>
                </div>
                <div className={`h-2 w-2 rounded-full transition-colors duration-300 ${activeMarketIdx === idx ? "bg-[#0F2537]" : "bg-[#8D253B]/20"}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Premium SVG Map inside a White Card */}
        <div className="lg:col-span-7 h-[40vh] md:h-[55vh] w-full relative flex items-center justify-center bg-white/90 backdrop-blur-md border border-white/20 shadow-lg rounded-[1.5rem] p-4">
          <svg className="w-full h-full text-[#8D253B]/10" viewBox="0 0 800 400" fill="none">
            {/* Ambient Background Grid */}
            <defs>
              <pattern id="mapGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.8" fill="rgba(141, 37, 59, 0.05)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mapGrid)" className="rounded-2xl" />

            {/* Stylized Abstract Continent Contours */}
            {/* North America */}
            <path d="M 80 100 Q 150 70 230 90 T 260 170 T 200 230 T 100 160 Z" fill="rgba(141, 37, 59, 0.015)" stroke="rgba(141, 37, 59, 0.04)" strokeWidth="0.8" />
            {/* South America */}
            <path d="M 210 240 Q 260 270 240 350 T 200 390 T 170 300 Z" fill="rgba(141, 37, 59, 0.015)" stroke="rgba(141, 37, 59, 0.04)" strokeWidth="0.8" />
            {/* Eurasia / Europe + Asia */}
            <path d="M 310 100 Q 420 50 560 70 T 730 110 T 750 220 T 600 290 T 450 250 T 320 180 Z" fill="rgba(141, 37, 59, 0.015)" stroke="rgba(141, 37, 59, 0.04)" strokeWidth="0.8" />
            {/* Africa */}
            <path d="M 390 200 Q 470 210 480 290 T 420 370 T 370 270 Z" fill="rgba(141, 37, 59, 0.015)" stroke="rgba(141, 37, 59, 0.04)" strokeWidth="0.8" />
            {/* Australia */}
            <path d="M 680 300 Q 750 310 730 370 T 650 350 Z" fill="rgba(141, 37, 59, 0.015)" stroke="rgba(141, 37, 59, 0.04)" strokeWidth="0.8" />

            {/* Trade Lane Arcs (Curved Bezier) */}
            {markets.map((market, idx) => {
              const isHovered = activeMarketIdx === idx;
              // Bezier Control Point to lift the curve upwards
              const ctrlX = (origin.x + market.x) / 2;
              const ctrlY = Math.min(origin.y, market.y) - Math.abs(origin.x - market.x) * 0.18 - 20;

              return (
                <g key={idx}>
                  {/* Glowing background line under active lane */}
                  {isHovered && (
                    <path
                      d={`M ${origin.x} ${origin.y} Q ${ctrlX} ${ctrlY} ${market.x} ${market.y}`}
                      stroke="#0F2537"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      opacity="0.15"
                      className="blur-[2px]"
                    />
                  )}
                  {/* Main lane line */}
                  <path
                    d={`M ${origin.x} ${origin.y} Q ${ctrlX} ${ctrlY} ${market.x} ${market.y}`}
                    stroke={isHovered ? "#0F2537" : "rgba(15, 37, 55, 0.15)"}
                    strokeWidth={isHovered ? 1.8 : 0.8}
                    strokeDasharray={isHovered ? "none" : "4 4"}
                    fill="none"
                    className="transition-all duration-300"
                  />
                  {/* Dynamic pulse particle along active lane */}
                  {isHovered && (
                    <circle r="3" fill="#0F2537">
                      <animateMotion
                        dur="1.8s"
                        repeatCount="indefinite"
                        path={`M ${origin.x} ${origin.y} Q ${ctrlX} ${ctrlY} ${market.x} ${market.y}`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Origin Node */}
            <g transform={`translate(${origin.x}, ${origin.y})`}>
              <circle r="8" fill="rgba(15, 37, 55, 0.15)" className="animate-ping" />
              <circle r="4.5" fill="#0F2537" />
              <circle r="2" fill="#FFFFFF" />
            </g>

            {/* Destination Nodes */}
            {markets.map((market, idx) => {
              const isHovered = activeMarketIdx === idx;
              return (
                <g
                  key={idx}
                  transform={`translate(${market.x}, ${market.y})`}
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveMarketIdx(idx)}
                  onMouseLeave={() => setActiveMarketIdx(null)}
                >
                  {/* Transparent hover target */}
                  <circle r="16" fill="transparent" />
                  {/* Outer glow ring */}
                  <circle
                    r={isHovered ? 9 : 5}
                    fill={isHovered ? "rgba(15, 37, 55, 0.1)" : "transparent"}
                    stroke={isHovered ? "#0F2537" : "transparent"}
                    strokeWidth="0.8"
                    className="transition-all duration-300"
                  />
                  {/* Inner solid dot */}
                  <circle
                    r={isHovered ? 4.5 : 2.5}
                    fill={isHovered ? "#0F2537" : "rgba(15, 37, 55, 0.45)"}
                    className="transition-all duration-300"
                  />
                  {/* Small City Name Label */}
                  <text
                    y="-12"
                    textAnchor="middle"
                    fill={isHovered ? "#0F2537" : "rgba(15, 37, 55, 0.35)"}
                    fontSize="8.5"
                    fontWeight={isHovered ? "bold" : "normal"}
                    fontFamily="monospace"
                    letterSpacing="0.05em"
                    className="transition-all duration-300 select-none pointer-events-none"
                  >
                    {market.name}
                  </text>
                </g>
              );
            })}
          </svg>
          
          {/* Tooltip Card Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <AnimatePresence>
              {selectedMarket && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.35 }}
                  className="absolute bottom-6 bg-white border border-white/20 shadow-xl rounded-2xl p-5 w-72 text-left pointer-events-auto"
                >
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#0F2537] block font-bold">Trade Lane Locked</span>
                  <h4 className="text-lg font-display font-bold text-[#8D253B] uppercase mt-0.5">{selectedMarket.city}</h4>
                  
                  <div className="mt-3 border-t border-[#8D253B]/10 pt-3 flex flex-col gap-2 text-[10px] font-mono tracking-widest text-[#8D253B]/70">
                    <div>
                      <span className="text-[#8D253B]/45 block text-[8px] uppercase">Elite Outlets</span>
                      <span className="text-[#8D253B] font-semibold block mt-0.5">{selectedMarket.hubs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Volume</span>
                      <span className="text-[#8D253B] font-semibold">{selectedMarket.volume}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Transit</span>
                      <span className="text-[#0F2537] font-bold">{selectedMarket.transit}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
