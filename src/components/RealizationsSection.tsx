"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const categories = ["Všetky", "Pergoly", "Terasy", "Sklenené systémy", "Záhrady"];

const realizations = [
  {
    id: 1,
    title: "Modernistická terasa, Bratislava",
    category: "Terasy",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=85",
    size: "large",
  },
  {
    id: 2,
    title: "Bioklimatická pergola, Trnava",
    category: "Pergoly",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=85",
    size: "small",
  },
  {
    id: 3,
    title: "Sklenená záhradná stena, Nitra",
    category: "Sklenené systémy",
    year: "2023",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=85",
    size: "small",
  },
  {
    id: 4,
    title: "Drevená pergola pri bazéne, Košice",
    category: "Pergoly",
    year: "2023",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85",
    size: "small",
  },
  {
    id: 5,
    title: "Luxusná záhradná terasa, Piešťany",
    category: "Záhrady",
    year: "2023",
    image: "https://images.unsplash.com/photo-1585264550248-1778be3b6368?w=800&q=85",
    size: "large",
  },
  {
    id: 6,
    title: "Zimná záhrada, Žilina",
    category: "Sklenené systémy",
    year: "2023",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=85",
    size: "small",
  },
];

export default function RealizationsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("Všetky");
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const filtered =
    activeCategory === "Všetky"
      ? realizations
      : realizations.filter((r) => r.category === activeCategory);

  return (
    <section id="realizacie" className="py-32 lg:py-48 bg-charcoal relative overflow-hidden" ref={ref}>
      {/* Subtle background pattern */}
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
              <span className="text-wood text-xs tracking-label uppercase font-medium">
                Portfólio
              </span>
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

          {/* Category filter */}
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

        {/* Gallery Grid */}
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
                className={`group relative overflow-hidden cursor-pointer ${
                  item.size === "large" ? "sm:col-span-2" : ""
                }`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                onClick={() => setLightboxImg(item.image)}
              >
                <div className={`relative overflow-hidden ${item.size === "large" ? "aspect-[16/9]" : "aspect-square"}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  {/* Overlay */}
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
                    <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-400 delay-100">
                      <span className="text-xs text-white/60 flex items-center gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/>
                          <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                        Zobraziť detail
                      </span>
                    </div>
                  </div>

                  {/* Corner number */}
                  <div className="absolute top-4 right-4 text-white/20 font-mono text-xs">
                    {String(item.id).padStart(2, "0")}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View all CTA */}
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
        {lightboxImg && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
          >
            <motion.div
              className="relative max-w-5xl w-full max-h-[85vh] aspect-video"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={lightboxImg} alt="Realizácia" fill className="object-contain" />
            </motion.div>
            <button
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors text-3xl"
              onClick={() => setLightboxImg(null)}
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
