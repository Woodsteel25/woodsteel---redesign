"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      bgRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.08)`;
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] flex flex-col overflow-hidden bg-deep-black">
      {/* Atmospheric gradient background with parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-[-5%] transition-transform duration-[800ms] ease-out"
          style={{
            transform: "scale(1.08)",
            background: `
              radial-gradient(ellipse at 65% 55%, rgba(90,60,20,0.55) 0%, transparent 55%),
              radial-gradient(ellipse at 25% 35%, rgba(40,28,10,0.4) 0%, transparent 45%),
              radial-gradient(ellipse at 80% 20%, rgba(60,45,18,0.3) 0%, transparent 40%),
              linear-gradient(160deg, #0c0b08 0%, #1a1610 25%, #221c10 50%, #181410 75%, #0a0a08 100%)
            `,
          }}
        />
        {/* Subtle texture lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 120px,
              rgba(184,148,90,0.5) 120px,
              rgba(184,148,90,0.5) 121px
            )`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />
      </div>

      {/* Decorative grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[8.33%] top-0 bottom-0 w-px bg-white/4" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/4" />
        <div className="absolute right-[8.33%] top-0 bottom-0 w-px bg-white/4" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-20 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-wood" />
            <span className="text-wood text-xs tracking-label uppercase font-medium">
              Premium Outdoor Living
            </span>
          </div>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            className="font-display text-display-2xl font-light text-white max-w-4xl"
            initial={{ y: 100, opacity: 0 }}
            animate={loaded ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            Architektúra
            <br />
            <em className="not-italic text-wood-light">vonkajšieho</em>
            <br />
            priestoru.
          </motion.h1>
        </div>

        <motion.p
          className="mt-8 text-white/60 font-light text-lg max-w-lg leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Pergoly, terasy a sklenené systémy navrhnuté pre váš ideálny životný
          štýl. Kde dizajn stretá prirodzenosť.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            onClick={() => document.getElementById("pergoly")?.scrollIntoView({ behavior: "smooth" })}
            className="group flex items-center gap-3 bg-wood text-white px-8 py-4 text-sm font-medium tracking-wider uppercase transition-all duration-300 hover:bg-wood-light"
          >
            Objaviť kolekcie
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={() => document.getElementById("realizacie")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-3 border border-white/30 text-white/80 px-8 py-4 text-sm font-medium tracking-wider uppercase hover:border-white hover:text-white transition-all duration-300"
          >
            Naše realizácie
          </button>
        </motion.div>

        <motion.div
          className="mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-10"
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 1.3 }}
        >
          {[
            { value: "15+", label: "Rokov skúseností" },
            { value: "500+", label: "Realizácií" },
            { value: "100%", label: "Spokojnosť" },
          ].map((stat) => (
            <div key={stat.value} className="flex items-center gap-4">
              <span className="font-display text-3xl font-light text-wood-light">{stat.value}</span>
              <span className="text-xs text-white/40 uppercase tracking-wider max-w-[80px] leading-tight">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 right-8 lg:right-12 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 bg-wood"
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", repeatDelay: 0.5 }}
            style={{ height: "40%" }}
          />
        </div>
        <span className="text-white/20 text-[10px] tracking-widest uppercase" style={{ writingMode: "vertical-rl" }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
