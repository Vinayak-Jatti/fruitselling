"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

export default function ExportLogistics() {
  const [temperature, setTemperature] = useState(5.0);
  const [humidity, setHumidity] = useState(85);
  const chartPoints = useRef<number[]>([5.1, 5.0, 4.9, 5.0, 5.1, 5.0, 5.2, 5.0, 4.9, 5.0, 5.0, 5.1]);

  useEffect(() => {
    // Generate slight fluctuations for high-fidelity active telemetry feel
    const interval = setInterval(() => {
      setTemperature((prev) => {
        const delta = (Math.random() - 0.5) * 0.2;
        const next = Math.max(4.8, Math.min(5.2, prev + delta));
        
        // Update history
        chartPoints.current.shift();
        chartPoints.current.push(Number(next.toFixed(1)));
        
        return Number(next.toFixed(2));
      });
      setHumidity((prev) => {
        const delta = Math.floor((Math.random() - 0.5) * 3);
        return Math.max(82, Math.min(88, prev + delta));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Compute SVG line path coordinates based on temperature logs
  const svgPath = chartPoints.current
    .map((temp, index) => {
      const x = (index / (chartPoints.current.length - 1)) * 100;
      // Map temp range 4.5 - 5.5 to Y range 80 - 20 (inverted coordinate system)
      const y = 80 - ((temp - 4.5) / 1.0) * 60;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div
      id="logistics"
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#F0F8FF] text-[#0F2537] z-10 overflow-hidden select-none flex items-center"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-12 left-10 w-96 h-96 rounded-full bg-[#0288d1]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-10 w-96 h-96 rounded-full bg-[#00acc1]/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Editorial text Column */}
        <div className="flex flex-col items-start">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#0288d1] mb-3">
            Cold Chain Systems
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight text-[#0F2537] uppercase leading-none">
            CLIMATE SHIELDED<br />LOGISTICS
          </h2>
          <p className="mt-6 text-xs text-[#0F2537]/80 leading-relaxed tracking-widest max-w-lg font-light">
            From picking to delivery, our fruits reside inside a continuous, digitally monitored thermal cocoon. We combine express air shipping and specialized sea freight with carbon offsets, maintaining cargo vitality across oceans.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 w-full max-w-md">
            <div className="border border-[#0F2537]/15 bg-[#0F2537]/[0.02] p-4 rounded-xl">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#0F2537]/50 block">Thermal cocoon</span>
              <span className="text-2xl font-display font-bold text-[#0F2537] mt-1 block">5.0&deg;C &plusmn; 0.2&deg;</span>
            </div>
            <div className="border border-[#0F2537]/15 bg-[#0F2537]/[0.02] p-4 rounded-xl">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#0F2537]/50 block">Humidity Lock</span>
              <span className="text-2xl font-display font-bold text-[#0F2537] mt-1 block">85% Saturation</span>
            </div>
            <div className="border border-[#0F2537]/15 bg-[#0F2537]/[0.02] p-4 rounded-xl">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#0F2537]/50 block">Carbon Profile</span>
              <span className="text-2xl font-display font-bold text-[#0288d1] mt-1 block">100% Offset</span>
            </div>
            <div className="border border-[#0F2537]/15 bg-[#0F2537]/[0.02] p-4 rounded-xl">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#0F2537]/50 block">Global Transit</span>
              <span className="text-2xl font-display font-bold text-[#0F2537] mt-1 block">&lt; 36 hrs Air</span>
            </div>
          </div>
        </div>

        {/* Right Telemetry Dashboard Column */}
        <div className="w-full flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md glass-ice border border-[#0F2537]/25 p-6 md:p-8 flex flex-col gap-6"
          >
            {/* Header / Active status indicator */}
            <div className="flex items-center justify-between border-b border-[#0F2537]/15 pb-4">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-[#0F2537]/50 uppercase">Container ID</span>
                <span className="text-xs font-bold text-[#0F2537] block mt-0.5">DR-9908X &middot; CARGO</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-[#0288d1]/30 bg-[#0288d1]/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[8px] uppercase font-bold tracking-widest text-emerald-600">LINKED</span>
              </div>
            </div>

            {/* Central live dials */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-[#0F2537]/15 bg-[#0F2537]/[0.02] rounded-xl p-4 flex flex-col items-center">
                <span className="text-[9px] uppercase font-mono tracking-widest text-[#0F2537]/50">CORE TEMP</span>
                <span className="text-3xl font-display font-black text-[#0F2537] mt-2 block">
                  {temperature.toFixed(1)}&deg;C
                </span>
              </div>
              <div className="border border-[#0F2537]/15 bg-[#0F2537]/[0.02] rounded-xl p-4 flex flex-col items-center">
                <span className="text-[9px] uppercase font-mono tracking-widest text-[#0F2537]/50">HUMIDITY</span>
                <span className="text-3xl font-display font-black text-[#0F2537] mt-2 block">
                  {humidity}%
                </span>
              </div>
            </div>

            {/* Live Chart Container */}
            <div className="border border-[#0F2537]/15 bg-[#0F2537]/[0.02] rounded-xl p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[9px] uppercase font-mono tracking-widest text-[#0F2537]/50">
                <span>Temp profile (30m)</span>
                <span className="text-[#0288d1] font-bold">Stable</span>
              </div>
              <div className="w-full h-24 relative mt-2 bg-[#0288d1]/5 rounded-xl overflow-hidden">
                {/* SVG Live Chart */}
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(15, 37, 55, 0.04)" strokeWidth="0.5" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(15, 37, 55, 0.04)" strokeWidth="0.5" />
                  <line x1="0" y1="80" x2="100" y2="80" stroke="rgba(15, 37, 55, 0.04)" strokeWidth="0.5" />
                  
                  {/* Glowing line path */}
                  <polyline
                    fill="none"
                    stroke="#0288d1"
                    strokeWidth="1.5"
                    points={svgPath}
                  />
                  {/* Fade gradient below line */}
                  <path
                    d={`M0,100 L${svgPath} L100,100 Z`}
                    fill="url(#chartGrad)"
                    opacity="0.1"
                  />
                  
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0288d1" />
                      <stop offset="100%" stopColor="#0288d1" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Shipment progress timeline */}
            <div className="flex flex-col gap-3 text-[9px] uppercase font-mono tracking-widest text-[#0F2537]/50 pt-2 border-t border-[#0F2537]/15">
              <div className="flex justify-between">
                <span>Transit leg</span>
                <span className="text-[#0F2537] font-bold">Orchard &rarr; Cargo Vessel</span>
              </div>
              <div className="w-full h-2.5 border border-[#0F2537]/15 bg-[#0F2537]/[0.02] rounded-full overflow-hidden p-0.5">
                <div className="w-2/3 h-full bg-[#0288d1] rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
