"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const roofTypes = [
  { name: "Polykarbonátové", desc: "Odľahčené, priehľadné riešenie so 100% UV ochranou.", icon: "☀️" },
  { name: "Sklenené", desc: "Prémiové bezpečnostné sklo pre maximálny vizuálny komfort.", icon: "💎" },
  { name: "Plné", desc: "Kompletná ochrana pred dažďom a slnkom, tepelná izolácia.", icon: "🏠" },
];

export default function TerraceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="strechy" className="py-32 lg:py-48 bg-deep-black relative overflow-hidden" ref={ref}>
      {/* Background texture */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      {/* Right half gradient image placeholder */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-40">
        <div
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse at 40% 40%, rgba(60,90,50,0.5) 0%, transparent 55%),
              radial-gradient(ellipse at 70% 70%, rgba(30,50,25,0.4) 0%, transparent 45%),
              linear-gradient(160deg, #0e1a0c 0%, #1a2818 40%, #0f2010 70%, #0a1208 100%)
            `,
          }}
        />
        {/* Architectural lines overlay */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `
              linear-gradient(rgba(184,148,90,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(184,148,90,0.3) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-black via-deep-black/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-12 h-px bg-wood" />
              <span className="text-wood text-xs tracking-label uppercase font-medium">Strešné systémy</span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                className="font-display text-display-xl font-light text-white leading-[1.1] mb-8"
                initial={{ y: 60, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Terasy &amp;
                <br />
                <span className="text-wood-light">Strešné</span> systémy
              </motion.h2>
            </div>

            <motion.p
              className="text-white/50 font-light text-lg leading-relaxed mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Strešné konštrukcie navrhnuté pre každý typ terasy. Moderné riešenia
              spájajú estetiku s funkčnosťou — pretože krytie terasy by malo byť
              rovnako krásne, ako priestor pod ním.
            </motion.p>

            {/* Roof types */}
            <div className="space-y-4 mb-12">
              {roofTypes.map((type, i) => (
                <motion.div
                  key={type.name}
                  className="group flex items-start gap-6 p-5 border border-white/10 hover:border-wood/40 transition-all duration-400 cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.1 }}
                >
                  <div className="w-10 h-10 bg-wood/10 flex items-center justify-center flex-shrink-0 group-hover:bg-wood/20 transition-colors duration-300">
                    <span className="text-lg">{type.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm tracking-wider uppercase mb-1">{type.name}</h4>
                    <p className="text-white/40 text-sm font-light">{type.desc}</p>
                  </div>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 pt-3">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="#b8945a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="group flex items-center gap-3 bg-wood text-white px-8 py-4 text-sm font-medium tracking-wider uppercase hover:bg-wood-light transition-all duration-300"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              onClick={() => document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })}
            >
              Zobraziť vzorky
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </div>

          {/* Right: gradient image showcase */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-square overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse at 35% 30%, rgba(80,110,60,0.2) 0%, transparent 50%),
                    radial-gradient(ellipse at 65% 65%, rgba(50,80,40,0.15) 0%, transparent 45%),
                    linear-gradient(145deg, #1a2818 0%, #0f1e0e 40%, #1e3018 65%, #0a1208 100%)
                  `,
                }}
              />
              {/* Interior lines to simulate architecture */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(184,148,90,0.4) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(184,148,90,0.4) 1px, transparent 1px)
                  `,
                  backgroundSize: "60px 60px",
                }}
              />
              {/* Central light source */}
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(ellipse at 50% 40%, rgba(184,148,90,0.08) 0%, transparent 60%)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-wood p-6 max-w-[200px]">
              <div className="text-white/70 text-xs uppercase tracking-wider mb-1">Záruka kvality</div>
              <div className="font-display text-2xl font-light text-white">10 rokov</div>
              <div className="text-white/50 text-xs mt-1">na všetky konštrukcie</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
