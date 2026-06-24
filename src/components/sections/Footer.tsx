"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Footer component containing brand identity, quick navigation links,
 * international coordinates, and a smooth scroll-to-top feature.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    const lenis = (window as any).lenis;
    if (el && lenis) {
      lenis.scrollTo(el);
    } else if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative w-full bg-[#08040C] text-white py-16 px-6 md:px-16 z-10 border-t border-white/5 select-none">
      {/* Scroll to Top Floating Button */}
      <div className="absolute right-6 md:right-16 -top-6">
        <motion.button
          onClick={() => scrollToSection("hero")}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-[#ff3d81] hover:bg-[#e02b6f] flex items-center justify-center cursor-pointer shadow-lg text-white border border-[#ff3d81]/20 transition-all duration-300"
          aria-label="Scroll to top"
        >
          {/* Custom ArrowUp SVG */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </motion.button>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        
        {/* Brand Information */}
        <div className="md:col-span-5 flex flex-col items-start text-left">
          <span 
            onClick={() => scrollToSection("hero")}
            className="text-lg font-display font-black tracking-[0.2em] text-white hover:text-[#ff3d81] transition-colors cursor-pointer"
          >
            DRAGON & RUBY
          </span>
          <p className="mt-4 text-xs text-white/50 leading-relaxed tracking-wider max-w-sm font-light">
            Providing private allocation crop accounts to global connoisseurs. Hand-selected agricultural masterpieces, preserved and delivered worldwide.
          </p>
          <div className="mt-6 flex gap-4 text-white/45">
            <a href="#" className="hover:text-[#ff3d81] transition-colors" aria-label="Instagram">
              {/* Custom Instagram SVG */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="hover:text-gold transition-colors" aria-label="LinkedIn">
              {/* Custom LinkedIn SVG */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors" aria-label="Website">
              {/* Custom Globe SVG */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div className="md:col-span-3 flex flex-col items-start text-left">
          <h4 className="text-[10px] font-mono tracking-widest text-[#d4af37] font-bold uppercase mb-4">
            Navigation
          </h4>
          <nav className="flex flex-col gap-2.5 text-xs text-white/60 font-light">
            <button
              onClick={() => scrollToSection("products")}
              className="hover:text-[#ff3d81] transition-colors cursor-pointer text-left"
            >
              Duality Discovery
            </button>
            <button
              onClick={() => scrollToSection("orchards")}
              className="hover:text-[#ff3d81] transition-colors cursor-pointer text-left"
            >
              Farming Excellence
            </button>
            <button
              onClick={() => scrollToSection("journey")}
              className="hover:text-[#ff3d81] transition-colors cursor-pointer text-left"
            >
              Harvest Journey
            </button>
            <button
              onClick={() => scrollToSection("logistics")}
              className="hover:text-[#ff3d81] transition-colors cursor-pointer text-left"
            >
              Logistics & telemetry
            </button>
          </nav>
        </div>

        {/* Global Coordinates */}
        <div className="md:col-span-4 flex flex-col items-start text-left font-mono tracking-widest text-white/50">
          <h4 className="text-[10px] text-[#d4af37] font-bold uppercase mb-4">
            Global Coordinates
          </h4>
          <div className="flex flex-col gap-3 text-[10px]">
            <div>
              <span className="text-white/30 block text-[8px] uppercase">Corporate Desk</span>
              <span className="text-white font-semibold block mt-0.5">desk@dragonandruby.com</span>
            </div>
            <div>
              <span className="text-white/30 block text-[8px] uppercase">Direct Lines</span>
              <span className="text-white font-semibold block mt-0.5">Tokyo &middot; London &middot; Dubai</span>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] font-mono tracking-widest text-white/35">
        <div>
          &copy; {currentYear} DRAGON & RUBY CULTIVATIONS. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">TERMS OF ALLOCATION</a>
          <a href="#" className="hover:text-white transition-colors">PRIVACY CODE</a>
        </div>
      </div>
    </footer>
  );
}
