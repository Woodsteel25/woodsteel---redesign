"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pergolas = [
  {
    id: "01",
    name: "Bioklimatická",
    subtitle: "Pergola",
    description:
      "Hliníkové lamelové pergoly s automaticky otočnými lamelami. Dokonalá kontrola svetla, vzduchu a ochrany pred počasím.",
    gradient: `
      radial-gradient(ellipse at 40% 30%, rgba(200,160,80,0.15) 0%, transparent 55%),
      radial-gradient(ellipse at 70% 75%, rgba(140,100,40,0.12) 0%, transparent 45%),
      linear-gradient(155deg, #3d2e18 0%, #2a1e0c 35%, #4a3820 60%, #1e1408 100%)
    `,
    features: ["Otočné lamely 0–135°", "Integrované LED", "Motorizované ovládanie", "IP44 certifikácia"],
  },
  {
    id: "02",
    name: "Drevená",
    subtitle: "Pergola",
    description:
      "Klasická elegancia dreva v modernom prevedení. Každá pergola je vyrobená z certifikovaného dreva s povrchovou úpravou odolnou voči poveternostným vplyvom.",
    gradient: `
      radial-gradient(ellipse at 30% 40%, rgba(160,110,50,0.18) 0%, transparent 50%),
      radial-gradient(ellipse at 65% 65%, rgba(100,65,20,0.14) 0%, transparent 45%),
      linear-gradient(155deg, #2a1808 0%, #3d2510 40%, #1e1408 65%, #4a2d10 100%)
    `,
    features: ["Teakové drevo", "Ručná výroba", "UV ochrana", "10-ročná záruka"],
  },
  {
    id: "03",
    name: "Hliníková",
    subtitle: "Pergola",
    description:
      "Moderná architektúra z lakovaného hliníka. Minimalistický dizajn s maximálnou odolnosťou a takmer nulovou údržbou.",
    gradient: `
      radial-gradient(ellipse at 50% 30%, rgba(150,160,170,0.12) 0%, transparent 55%),
      radial-gradient(ellipse at 30% 70%, rgba(100,110,120,0.10) 0%, transparent 45%),
      linear-gradient(155deg, #1e2028 0%, #141820 40%, #1a1e2a 65%, #0e1018 100%)
    `,
    features: ["RAL farby na výber", "Odolnosť do -30°C", "Integrovaný odvod vody", "Modularita"],
  },
];

export default function PergolasSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pergoly" className="py-32 lg:py-48 bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-px bg-wood" />
              <span className="text-wood text-xs tracking-label uppercase font-medium">Kolekcia</span>
            </motion.div>
            <div className="overflow-hidden">
              <motion.h2
                className="font-display text-display-xl font-light text-charcoal"
                initial={{ y: 60, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Pergoly
              </motion.h2>
            </div>
          </div>
          <motion.p
            className="text-muted font-light max-w-sm leading-relaxed"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Od bioklimatických pergol po klasické drevené konštrukcie — každý
            typ navrhnutý tak, aby dokonale zapadol do vašej architektúry.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {pergolas.map((pergola, i) => (
            <motion.div
              key={pergola.id}
              className="group relative bg-white overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
            >
              {/* Gradient image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{ background: pergola.gradient }}
                />
                {/* Subtle grid overlay */}
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(184,148,90,0.6) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(184,148,90,0.6) 1px, transparent 1px)
                    `,
                    backgroundSize: "40px 40px",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Number */}
                <div className="absolute top-6 left-6">
                  <span className="font-mono text-white/40 text-sm">{pergola.id}</span>
                </div>

                {/* Bottom name */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white/60 text-xs tracking-wider uppercase mb-1">{pergola.subtitle}</p>
                  <h3 className="font-display text-3xl font-light text-white">{pergola.name}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-muted font-light text-sm leading-relaxed mb-6">{pergola.description}</p>
                <ul className="space-y-2 mb-6">
                  {pergola.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-xs text-charcoal/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-wood flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className="group/btn flex items-center gap-2 text-charcoal text-xs font-medium tracking-widest uppercase hover:text-wood transition-colors duration-300">
                  Viac informácií
                  <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              {/* Animated bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left bg-wood" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button
            onClick={() => document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center gap-3 border border-charcoal/20 text-charcoal px-10 py-4 text-sm font-medium tracking-widest uppercase hover:bg-charcoal hover:text-white transition-all duration-400"
          >
            Nezáväzná konzultácia
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
