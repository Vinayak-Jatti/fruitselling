"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  range?: number;
  strength?: number;
  className?: string;
}

export default function MagneticButton({
  children,
  range = 65,
  strength = 0.4,
  className = "",
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      
      const distance = Math.sqrt(x * x + y * y);
      
      if (distance < range) {
        // Attract toward mouse coordinates relative to center
        gsap.to(el, {
          x: x * strength,
          y: y * strength,
          scale: 1.05,
          duration: 0.35,
          ease: "power2.out",
        });
      } else {
        // Reset when mouse is outside active range
        gsap.to(el, {
          x: 0,
          y: 0,
          scale: 1.0,
          duration: 0.55,
          ease: "power3.out",
        });
      }
    };

    const onMouseLeave = () => {
      // Re-center button with spring-back animation
      gsap.to(el, {
        x: 0,
        y: 0,
        scale: 1.0,
        duration: 0.65,
        ease: "elastic.out(1.1, 0.45)",
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [range, strength]);

  return (
    <button
      ref={buttonRef}
      className={`relative inline-block cursor-pointer outline-none focus:outline-none ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
