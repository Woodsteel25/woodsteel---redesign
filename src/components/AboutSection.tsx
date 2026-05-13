"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const stats = [
  { value: "2008", label: "Rok založenia" },
  { value: "500+", label: "Spokojných zákazníkov" },
  { value: "15", label: "Rokov na trhu" },
  { value: "4", label: "Krajiny pôsobenia" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="o-nas" className="py-32 lg:py-48 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-wood" />
                <span className="text-wood text-xs tracking-label uppercase font-medium">
                  O nás
                </span>
              </div>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                className="font-display text-display-xl font-light text-charcoal leading-[1.1] mb-8"
                initial={{ y: 60, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Premieňame exteriér
                <br />
                na{" "}
                <em className="not-italic text-gradient">životný priestor</em>
              </motion.h2>
            </div>

            <motion.p
              className="text-muted font-light text-lg leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              WOODSTEEL je prémiová slovenská značka špecializujúca sa na
              navrhovanie a realizáciu vonkajších priestorov najvyššej kvality.
              Od roku 2008 pomáhame domácnostiam a firmám premeniť ich exteriér
              na miesto, kde sa žije naplno.
            </motion.p>

            <motion.p
              className="text-muted font-light text-lg leading-relaxed mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Každý projekt pristupujeme individuálne — od prvého nákresu cez
              výrobu až po montáž. Používame výlučne certifikované materiály
              európskej proveniencie.
            </motion.p>

            <motion.button
              onClick={() => document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })}
              className="group flex items-center gap-3 text-charcoal text-sm font-medium tracking-wider uppercase border-b border-charcoal/20 pb-1 hover:border-wood hover:text-wood transition-all duration-300"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Dohodnúť si konzultáciu
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </div>

          {/* Right: Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85"
                alt="Premium outdoor living space"
                fill
                className="object-cover"
              />
              {/* Overlay card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 glass p-6">
                <p className="text-xs tracking-label text-wood uppercase font-medium mb-1">
                  Naša filozofia
                </p>
                <p className="text-charcoal font-display text-lg font-light leading-snug">
                  &ldquo;Dizajn pre vonkajší priestor, ktorý vydrží generácie.&rdquo;
                </p>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-wood/20 -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-cream -z-10" />
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          className="mt-24 pt-16 border-t border-charcoal/8 grid grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          {stats.map((stat, i) => (
            <div key={stat.value} className="text-center lg:text-left">
              <div className="font-display text-[3.5rem] font-light text-charcoal leading-none mb-2">
                {stat.value}
              </div>
              <div className="text-xs text-muted uppercase tracking-wider">{stat.label}</div>
              {i < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-4 bottom-4 w-px bg-charcoal/8" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
