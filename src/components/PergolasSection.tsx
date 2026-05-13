"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const pergolas = [
  {
    id: "01",
    name: "Bioklimatická",
    subtitle: "Pergola",
    description:
      "Hliníkové lamelové pergoly s automaticky otočnými lamelami. Dokonalá kontrola svetla, vzduchu a ochrany pred počasím.",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=85",
    features: ["Otočné lamely 0–135°", "Integrované LED", "Motorizované ovládanie", "IP44 certifikácia"],
    accent: "#b8945a",
  },
  {
    id: "02",
    name: "Drevená",
    subtitle: "Pergola",
    description:
      "Klasická elegancia dreva v modernom prevedení. Každá pergola je vyrobená z certifikovaného dreva s povrchovou úpravou odolnou voči poveternostným vplyvom.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85",
    features: ["Teakové drevo", "Ručná výroba", "UV ochrana", "10-ročná záruka"],
    accent: "#6b5a3e",
  },
  {
    id: "03",
    name: "Hliníková",
    subtitle: "Pergola",
    description:
      "Moderná architektúra z lakovaného hliníka. Minimalistický dizajn s maximálnou odolnosťou a takmer nulovou údržbou.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=85",
    features: ["RAL farby na výber", "Odolnosť do -30°C", "Integrovaný odvod vody", "Modularita"],
    accent: "#8a8a8a",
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
              <span className="text-wood text-xs tracking-label uppercase font-medium">
                Kolekcia
              </span>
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
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={pergola.image}
                  alt={pergola.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Number */}
                <div className="absolute top-6 left-6">
                  <span className="font-mono text-white/40 text-sm">{pergola.id}</span>
                </div>

                {/* Bottom content on image */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white/60 text-xs tracking-wider uppercase mb-1">
                    {pergola.subtitle}
                  </p>
                  <h3 className="font-display text-3xl font-light text-white">
                    {pergola.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-muted font-light text-sm leading-relaxed mb-6">
                  {pergola.description}
                </p>

                {/* Features */}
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

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left"
                style={{ background: pergola.accent }}
              />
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
