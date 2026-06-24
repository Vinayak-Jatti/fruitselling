"use client";

import React from "react";
import { motion } from "framer-motion";

interface CertCardProps {
  title: string;
  subtitle: string;
  desc: string;
  idCode: string;
  iconSvg: React.ReactNode;
}

function CertCard({ title, subtitle, desc, idCode, iconSvg }: CertCardProps) {
  return (
    <div
      className="relative p-8 flex flex-col justify-between h-[360px] cursor-pointer overflow-hidden transition-all duration-500 ease-out hover:scale-[1.02] bg-white/95 backdrop-blur-md rounded-3xl border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.1)]"
    >
      {/* Top logo & Standard details */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 text-[#8c6517]">
            {iconSvg}
          </div>
          <span className="text-[9px] font-mono tracking-widest text-[#8c6517] border border-[#8c6517]/25 px-2 py-0.5 rounded-lg bg-[#8c6517]/10 font-bold">
            GRADE AA
          </span>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8c6517] block">
            {subtitle}
          </span>
          <h3 className="text-xl md:text-2xl font-display font-black text-neutral-900 uppercase mt-1">
            {title}
          </h3>
        </div>
      </div>

      {/* Description */}
      <div>
        <p className="text-xs font-light text-neutral-700 leading-relaxed tracking-wider">
          {desc}
        </p>
        <div className="mt-6 border-t border-neutral-200 pt-4 flex items-center justify-between text-[9px] font-mono tracking-widest text-[#8c6517] font-bold">
          <span>VERIFICATION CODE</span>
          <span>{idCode}</span>
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  const certificationsData = [
    {
      title: "GLOBALG.A.P.",
      subtitle: "Good Agricultural Practice",
      desc: "Certifying our complete agricultural pipeline. Covers soil management, clean irrigation, pesticide-free pest control, and post-harvest sanitization procedures.",
      idCode: "GGN 406354891102",
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7 V17 M7 12 H17" />
          <circle cx="12" cy="12" r="3" strokeDasharray="1 1" />
        </svg>
      )
    },
    {
      title: "USDA Organic",
      subtitle: "Bio-Organic Cultivations",
      desc: "100% organic certification for both our Dragon Fruit and Pomegranate orchards. Zero synthetic fertilizers or pesticides, utilizing volcanic ash and biological soil layers.",
      idCode: "USDA-ORG-9908",
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full">
          <path d="M12 3 C16.97 3 21 7.03 21 12 C21 16.97 16.97 21 12 21 C7.03 21 3 16.97 3 12 C3 7.03 7.03 3 12 3 Z" />
          <path d="M9 12 C9 12 10.5 10.5 12 12 C13.5 13.5 15 12 15 12" />
        </svg>
      )
    },
    {
      title: "BRCGS Food Safety",
      subtitle: "Global Safety Standards",
      desc: "Audited packing facilities and transit security protocols. Holds the highest double-A grading (Grade AA) for automated hygiene barriers, packing sterility, and micro-climate lockers.",
      idCode: "BRC-AA-0925",
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
        </svg>
      )
    }
  ];

  return (
    <div
      id="certifications"
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#14051D] text-white z-10 overflow-hidden select-none flex items-center"
    >
      {/* Decorative background blur */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[#ffe088]/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Editorial Title */}
        <div className="mb-20 flex flex-col items-start text-left">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-3">
            Standards & Audits
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-white uppercase leading-none">
            QUALITY CERTIFICATIONS
          </h2>
          <p className="mt-4 text-xs text-white/70 tracking-wider max-w-md">
            Our Orchards and packing installations are fully compliant with global food hygiene and sustainable farming standards.
          </p>
        </div>

        {/* Static Luxury Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
            >
              <CertCard {...cert} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
