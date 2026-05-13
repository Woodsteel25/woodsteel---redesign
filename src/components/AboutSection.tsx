"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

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
                <span className="text-wood text-xs tracking-label uppercase font-medium">O nás</span>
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

          {/* Right: Gradient image placeholder */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              {/* Premium gradient simulating architectural photography */}
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse at 30% 25%, rgba(184,148,90,0.12) 0%, transparent 50%),
                    radial-gradient(ellipse at 70% 70%, rgba(120,90,40,0.10) 0%, transparent 45%),
                    linear-gradient(160deg, #2a2418 0%, #1e1c14 30%, #3a2e20 55%, #181410 80%, #0e0c08 100%)
                  `,
                }}
              />
              {/* Architectural line overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    linear-gradient(0deg, transparent 49.5%, rgba(184,148,90,0.4) 49.5%, rgba(184,148,90,0.4) 50.5%, transparent 50.5%),
                    linear-gradient(90deg, transparent 49.5%, rgba(184,148,90,0.4) 49.5%, rgba(184,148,90,0.4) 50.5%, transparent 50.5%)
                  `,
                }}
              />
              {/* Simulated light source */}
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(ellipse at 40% 35%, rgba(255,220,160,0.06) 0%, transparent 60%)",
                }}
              />

              {/* Overlay card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 p-6" style={{ backdropFilter: "blur(20px)" }}>
                <p className="text-xs tracking-label text-wood uppercase font-medium mb-1">Naša filozofia</p>
                <p className="text-charcoal font-display text-lg font-light leading-snug">
                  &ldquo;Dizajn pre vonkajší priestor, ktorý vydrží generácie.&rdquo;
                </p>
              </div>
            </div>

            {/* Decorative accents */}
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
          {stats.map((stat) => (
            <div key={stat.value} className="text-center lg:text-left">
              <div className="font-display text-[3.5rem] font-light text-charcoal leading-none mb-2">
                {stat.value}
              </div>
              <div className="text-xs text-muted uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
