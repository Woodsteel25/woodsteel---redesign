"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const glassSystems = [
  {
    id: "01",
    name: "Posuvné sklenené steny",
    description: "Plne posuvné sklenené panely eliminujú hranicu medzi interiérom a exteriérom. Systém bez viditeľných stĺpikov.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=85",
  },
  {
    id: "02",
    name: "Fixné sklenené zábradlia",
    description: "Bezpečnostné kalené sklo pre terasy a balkóny. Transparentná ochrana s maximálnym výhľadom.",
    image: "https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=600&q=85",
  },
  {
    id: "03",
    name: "Zimné záhrady",
    description: "Celoročné obývanie vonkajšieho priestoru. Tepelnoizolačné sklo s integrovanou sieťou tienenia.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85",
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
            <span className="text-wood text-xs tracking-label uppercase font-medium">
              Sklenené systémy
            </span>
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
              className={`group relative overflow-hidden bg-charcoal cursor-pointer ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.01 }}
            >
              <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                <Image
                  src={system.image}
                  alt={system.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="font-mono text-white/30 text-xs">{system.id}</span>
                  <h3 className="font-display text-2xl font-light text-white mt-2 mb-3">
                    {system.name}
                  </h3>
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

        {/* Full-width accent banner */}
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
