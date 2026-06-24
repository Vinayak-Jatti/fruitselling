"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

interface HeroProps {
  onHoverFruit?: (fruit: "dragonfruit" | "pomegranate" | "none") => void;
}

export default function Hero({ onHoverFruit }: HeroProps = {}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch((err) => {
        console.warn("Autoplay was prevented by browser policy", err);
      });
    }
  }, []);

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
    <div className="relative w-full h-screen flex flex-col justify-between px-6 md:px-16 py-8 z-10 overflow-hidden bg-transparent text-white">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
        <video
          ref={videoRef}
          src="/hero.mp4"
          loop
          muted
          playsInline
          autoPlay
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Glass Navigation Header - Light Version */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
        className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl h-16 glass-nav-light px-6 md:px-8 flex items-center justify-between z-50"
      >
        <div 
          onClick={() => scrollToSection("hero")}
          className="text-md md:text-lg font-display font-black tracking-[0.2em] text-black hover:text-[#00000] transition-colors cursor-pointer select-none"
        >
          DRAGON & RUBY
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("products")}
            className="text-[10px] uppercase font-bold tracking-[0.25em] text-black/70 hover:text-[#ff3d81] transition-colors cursor-pointer"
          >
            Discovery
          </button>
          <button
            onClick={() => scrollToSection("orchards")}
            className="text-[10px] uppercase font-bold tracking-[0.25em] text-black/70 hover:text-[#00000] transition-colors cursor-pointer"
          >
            Excellence
          </button>
          <button
            onClick={() => scrollToSection("journey")}
            className="text-[10px] uppercase font-bold tracking-[0.25em] text-black/70 hover:text-[#00000] transition-colors cursor-pointer"
          >
            Journey
          </button>
          <button
            onClick={() => scrollToSection("logistics")}
            className="text-[10px] uppercase font-bold tracking-[0.25em] text-black/70 hover:text-[#00000] transition-colors cursor-pointer"
          >
            Logistics
          </button>
          <button
            onClick={() => scrollToSection("global")}
            className="text-[10px] uppercase font-bold tracking-[0.25em] text-black/70 hover:text-[#00000] transition-colors cursor-pointer"
          >
            Global
          </button>
          <button
            onClick={() => scrollToSection("certifications")}
            className="text-[10px] uppercase font-bold tracking-[0.25em] text-black/70 hover:text-[#00000] transition-colors cursor-pointer"
          >
            Certifications
          </button>
        </nav>

        <div>
          <MagneticButton
            onClick={() => scrollToSection("contact")}
            className="border border-black/10 hover:border-transparent text-[10px] text-black hover:text-white bg-black/5 hover:bg-black font-bold tracking-widest px-5 py-2 rounded-full transition-all uppercase"
          >
            Inquire
          </MagneticButton>
        </div>
      </motion.header>

      {/* Hero Body Content */}
      <div className="flex flex-col items-center justify-center flex-1 z-10 select-none text-center mt-16">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] text-[#b11226] mb-4 md:mb-6"
        >
          The Excellence of Harvest
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[110px] font-black uppercase tracking-tight text-white leading-[0.9] select-none"
        >
          CULTIVATING
          <br />
          <span className="ml-[0.2em] italic font-light opacity-80 text-[#b11226]">
            SPLENDOR
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="mt-6 md:mt-8 text-xs sm:text-sm font-light leading-relaxed tracking-wider text-white/75 max-w-xl mx-auto"
        >
          Precision picked. Globally delivered. The apex of botanical curation.
        </motion.p>
      </div>

      {/* Footer and Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1 }}
        className="w-full flex items-end justify-between z-10 pointer-events-none select-none text-[10px] uppercase font-bold tracking-[0.2em] text-white/50"
      >
        <div className="hidden md:block">
          EST. 2026 / CULTIVATION
        </div>

        {/* Animated Scroll Indicator */}
        <div className="mx-auto md:mx-0 flex flex-col items-center gap-3">
          <span className="text-white/70">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-white/15 relative overflow-hidden">
            <motion.div
              animate={{
                y: ["-100%", "100%"]
              }}
              transition={{
                duration: 2.0,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 left-0 w-full h-1/2 bg-[#b11226]"
            />
          </div>
        </div>

        <div className="hidden md:block text-right">
          TOKYO &middot; LONDON &middot; DUBAI
        </div>
      </motion.div>
    </div>
  );
}
