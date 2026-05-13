"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const categories = ["Všetky", "Pergoly", "Terasy", "Sklenené systémy", "Záhrady"];

const GRADIENTS = {
  pergola_warm: `radial-gradient(ellipse at 40% 35%, rgba(180,130,60,0.22) 0%, transparent 55%), linear-gradient(155deg, #3d2e18 0%, #2a1e0c 40%, #4a3820 65%, #1a1208 100%)`,
  pergola_rich: `radial-gradient(ellipse at 35% 30%, rgba(160,110,50,0.2) 0%, transparent 50%), linear-gradient(155deg, #2a1808 0%, #3d2510 45%, #1e1408 70%, #4a2d10 100%)`,
  glass_cool: `radial-gradient(ellipse at 45% 35%, rgba(100,140,180,0.18) 0%, transparent 55%), linear-gradient(145deg, #0e1828 0%, #101c32 45%, #0a1420 70%, #06101a 100%)`,
  terrace_green: `radial-gradient(ellipse at 40% 40%, rgba(60,100,50,0.2) 0%, transparent 55%), linear-gradient(160deg, #0e1a0c 0%, #1a2818 45%, #0f2010 70%, #0a1208 100%)`,
  garden_warm: `radial-gradient(ellipse at 50% 40%, rgba(140,120,70,0.18) 0%, transparent 55%), linear-gradient(155deg, #1e1c10 0%, #2a2818 45%, #161408 70%, #0e0c06 100%)`,
  glass_warm: `radial-gradient(ellipse at 35% 35%, rgba(140,120,80,0.15) 0%, transparent 50%), linear-gradient(145deg, #1e1a10 0%, #2a2418 45%, #181408 70%, #0e0c06 100%)`,
};

const realizations = [
  { id: 1, title: "Modernistická terasa, Bratislava",  category: "Terasy",            year: "2024", gradient: GRADIENTS.terrace_green, size: "large" },
  { id: 2, title: "Bioklimatická pergola, Trnava",     category: "Pergoly",           year: "2024", gradient: GRADIENTS.pergola_warm,  size: "small" },
  { id: 3, title: "Sklenená záhradná stena, Nitra",    category: "Sklenené systémy",  year: "2023", gradient: GRADIENTS.glass_cool,    size: "small" },
  { id: 4, title: "Drevená pergola pri bazéne, Košice", category: "Pergoly",          year: "2023", gradient: GRADIENTS.pergola_rich,  size: "small" },
  { id: 5, title: "Luxusná záhradná terasa, Piešťany", category: "Záhrady",           year: "2023", gradient: GRADIENTS.garden_warm,   size: "large" },
  { id: 6, title: "Zimná záhrada, Žilina",             category: "Sklenené systémy",  year: "2023", gradient: GRADIENTS.glass_warm,    size: "small" },
];

export default function RealizationsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("Všetky");
  const [lightboxGradient, setLightboxGradient] = useState<string | null>(null);
  const [lightboxTitle, setLightboxTitle] = useState("");

  const filtered =
    activeCategory === "Všetky"
      ? realizations
      : realizations.filter((r) => r.category === activeCategory);

  return (
    <section id="realizacie" className="py-32 lg:py-48 bg-charcoal relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <div>
            <motion.div
              className="flex items-center gap-4 mb-6"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="w-12 h-px bg-wood" />
              <span className="text-wood text-xs tracking-label uppercase font-medium">Portfólio</span>
            </motion.div>
            <div className="overflow-hidden">
              <motion.h2
                className="font-display text-display-xl font-light text-white"
                initial={{ y: 60, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Naše realizácie
              </motion.h2>
            </div>
          </div>

          {/* Filter */}
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-wood text-white"
                    : "border border-white/20 text-white/50 hover:border-wood/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Gallery grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                className={`group relative overflow-hidden cursor-pointer ${item.size === "large" ? "sm:col-span-2" : ""}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                onClick={() => { setLightboxGradient(item.gradient); setLightboxTitle(item.title); }}
              >
                <div className={`relative overflow-hidden ${item.size === "large" ? "aspect-[16/9]" : "aspect-square"}`}>
                  {/* Gradient placeholder */}
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={{ background: item.gradient }}
                  />
                  {/* Grid texture */}
                  <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(184,148,90,0.5) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(184,148,90,0.5) 1px, transparent 1px)
                      `,
                      backgroundSize: "50px 50px",
                    }}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors duration-400" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                    <div className="flex items-center gap-3 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                      <span className="text-wood text-xs tracking-wider uppercase">{item.category}</span>
                      <span className="text-white/40 text-xs">·</span>
                      <span className="text-white/40 text-xs">{item.year}</span>
                    </div>
                    <h3 className="font-display text-xl font-light text-white opacity-0 group-hover:opacity-100 transition-opacity duration-400 delay-75">
                      {item.title}
                    </h3>
                  </div>

                  <div className="absolute top-4 right-4 text-white/20 font-mono text-xs">
                    {String(item.id).padStart(2, "0")}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View all */}
        <motion.div
          className="mt-12 flex items-center justify-between"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="h-px bg-white/10 flex-1" />
          <button className="mx-8 group flex items-center gap-3 text-white/50 text-xs font-medium tracking-widest uppercase hover:text-wood transition-colors duration-300">
            Zobraziť všetky realizácie
            <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="h-px bg-white/10 flex-1" />
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxGradient && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxGradient(null)}
          >
            <motion.div
              className="relative max-w-5xl w-full aspect-video overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0" style={{ background: lightboxGradient }} />
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(rgba(184,148,90,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(184,148,90,0.5) 1px, transparent 1px)`,
                  backgroundSize: "60px 60px",
                }}
              />
              <div className="absolute bottom-8 left-8">
                <p className="text-wood text-xs tracking-label uppercase font-medium mb-2">Realizácia</p>
                <h3 className="font-display text-2xl font-light text-white">{lightboxTitle}</h3>
              </div>
            </motion.div>
            <button
              className="absolute top-6 right-6 w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors text-xl"
              onClick={() => setLightboxGradient(null)}
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
