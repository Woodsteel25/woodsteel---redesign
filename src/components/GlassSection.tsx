"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const glassSystems = [
  {
    id: "01",
    name: "Posuvné sklenené steny",
    description:
      "Plne posuvné sklenené panely eliminujú hranicu medzi interiérom a exteriérom. Systém bez viditeľných stĺpikov.",
    gradient: `
      radial-gradient(ellipse at 40% 35%, rgba(100,140,180,0.15) 0%, transparent 55%),
      radial-gradient(ellipse at 65% 65%, rgba(60,90,130,0.12) 0%, transparent 45%),
      linear-gradient(145deg, #0e1828 0%, #101c32 40%, #0a1420 65%, #060e1a 100%)
    `,
    large: true,
  },
  {
    id: "02",
    name: "Fixné sklenené zábradlia",
    description:
      "Bezpečnostné kalené sklo pre terasy a balkóny. Transparentná ochrana s maximálnym výhľadom.",
    gradient: `
      radial-gradient(ellipse at 50% 40%, rgba(180,160,120,0.12) 0%, transparent 50%),
      linear-gradient(145deg, #1e1c18 0%, #2a2620 40%, #161410 65%, #0e0c08 100%)
    `,
    large: false,
  },
  {
    id: "03",
    name: "Zimné záhrady",
    description:
      "Celoročné obývanie vonkajšieho priestoru. Tepelnoizolačné sklo s integrovanou sieťou tienenia.",
    gradient: `
      radial-gradient(ellipse at 35% 30%, rgba(140,120,80,0.14) 0%, transparent 50%),
      radial-gradient(ellipse at 65% 70%, rgba(100,85,50,0.10) 0%, transparent 45%),
      linear-gradient(145deg, #1e1a10 0%, #2a2418 40%, #181408 65%, #0e0c06 100%)
    `,
    large: false,
  },
];

export default function GlassSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="sklo" className="py-32 lg:py-48 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            className="flex items-center justify-center gap-4 mb-6"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="w-12 h-px bg-wood" />
            <span className="text-wood text-xs tracking-label uppercase font-medium">Sklenené systémy</span>
            <div className="w-12 h-px bg-wood" />
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-display-xl font-light text-charcoal"
              initial={{ y: 60, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Svetlo, priestor,{" "}
              <em className="not-italic text-gradient">transparentnosť</em>
            </motion.h2>
          </div>

          <motion.p
            className="mt-6 text-muted font-light text-lg max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Sklenené konštrukcie redefinujú vzťah medzi vnútorným a vonkajším
            priestorom. Čistý dizajn, prémiové materiály.
          </motion.p>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {glassSystems.map((system, i) => (
            <motion.div
              key={system.id}
              className={`group relative overflow-hidden bg-charcoal cursor-pointer ${system.large ? "lg:col-span-2" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.01 }}
            >
              <div className={`relative overflow-hidden ${system.large ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                {/* Gradient background */}
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{ background: system.gradient }}
                />
                {/* Architectural pattern */}
                <div
                  className="absolute inset-0 opacity-[0.08]"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(184,148,90,0.5) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(184,148,90,0.5) 1px, transparent 1px)
                    `,
                    backgroundSize: "50px 50px",
                  }}
                />
                {/* Light source simulation */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "radial-gradient(ellipse at 40% 30%, rgba(255,240,200,0.05) 0%, transparent 55%)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="font-mono text-white/30 text-xs">{system.id}</span>
                  <h3 className="font-display text-2xl font-light text-white mt-2 mb-3">{system.name}</h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed max-w-sm opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    {system.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                    <span className="text-wood text-xs tracking-wider uppercase">Zobraziť viac</span>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="#b8945a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          className="mt-16 bg-cream p-10 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div>
            <p className="text-xs tracking-label text-wood uppercase font-medium mb-3">Bezplatná konzultácia</p>
            <h3 className="font-display text-2xl lg:text-3xl font-light text-charcoal">
              Navrhujeme na mieru. Každý projekt je unikátny.
            </h3>
          </div>
          <button
            onClick={() => document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })}
            className="flex-shrink-0 group flex items-center gap-3 bg-charcoal text-white px-8 py-4 text-sm font-medium tracking-wider uppercase hover:bg-wood transition-all duration-300"
          >
            Objednať konzultáciu
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
