"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  {
    phase: "01 &middot; Genesis",
    title: "Moonlight Blossoms",
    desc: "For the Pitaya, fertilization occurs on a single night. Our master growers manually hand-pollinate each flower under moonlight, selecting only the strongest buds for maturation.",
  },
  {
    phase: "02 &middot; Maturation",
    title: "Solar Infusion",
    desc: "The fruits are exposed to up to 14 hours of sunlight daily. Pomegranates undergo sun-curing to harden their skin into a robust garnet shield, while pitayas expand under controlled micro-drip hydration.",
  },
  {
    phase: "03 &middot; Selection",
    title: "Surgical Extraction",
    desc: "Each fruit is tested on the branch using optical refractometers to ensure sugar (Brix) levels exceed 13°. Hand-picked by harvesters wearing silk gloves to prevent rind scoring.",
  },
  {
    phase: "04 &middot; Finishing",
    title: "Luxury Preservation",
    desc: "Fruit is stored in specialized linen wrap inside custom-molded wooden crates. Each crate features integrated NFC sensors monitoring humidity and temp stability during transport.",
  },
];

export default function HarvestJourney() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Only run on client
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    // Animate the timeline progress line
    const lineAnim = gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top 40%",
          end: "bottom 60%",
          scrub: 0.5,
        },
      }
    );

    // Reveal steps dynamically
    stepRefs.current.forEach((stepEl) => {
      if (!stepEl) return;
      
      const reveal = gsap.fromTo(
        stepEl.querySelectorAll(".reveal-target"),
        { opacity: 0, y: 45, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.0,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stepEl,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => {
      lineAnim.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div
      ref={triggerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#081C15] text-white z-10 overflow-hidden select-none"
    >
      {/* Editorial Title */}
      <div className="max-w-6xl mx-auto w-full mb-20 flex flex-col items-center text-center">
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d4af37] mb-3">
          Harvest Timeline
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-white uppercase">
          THE HARVEST JOURNEY
        </h2>
        <p className="mt-3 text-xs text-white/50 tracking-wider max-w-md">
          A meticulously choreographed timeline tracking our fruit from nocturnal fertilization to carbon-neutral luxury transit.
        </p>
      </div>

      <div className="max-w-5xl mx-auto w-full relative">
        {/* Central Vertical Progress Line */}
        <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 h-full w-[2px] bg-white/10 pointer-events-none" />
        <div
          ref={lineRef}
          className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-[#a7f3d0] via-[#0b513d] to-[#d4af37] origin-top pointer-events-none"
        />

        {/* Timeline Steps */}
        <div className="flex flex-col gap-24 md:gap-32 relative">
          {steps.map((step, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={idx}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                className={`flex flex-col md:flex-row items-start relative w-full ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Visual node on line */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#081C15] border-2 border-white z-10 top-1.5" />

                {/* Content Box */}
                <div
                  className={`w-full md:w-[45%] pl-10 md:pl-0`}
                >
                  <div className="bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.1)] relative transition-transform duration-500 hover:scale-[1.02]">
                    <div className="reveal-target">
                      <span
                        className="text-[10px] font-mono tracking-widest text-[#8c6517] font-bold uppercase"
                        dangerouslySetInnerHTML={{ __html: step.phase }}
                      />
                      <h3 className="text-xl md:text-2xl font-display font-black text-neutral-900 uppercase mt-1">
                        {step.title}
                      </h3>
                    </div>

                    <p className="reveal-target mt-4 text-xs font-light leading-relaxed tracking-wider text-neutral-700">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
