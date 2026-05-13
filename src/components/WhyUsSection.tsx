"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pillars = [
  {
    num: "01",
    title: "Dizajn na mieru",
    description: "Každý projekt začína dôkladnou analýzou vašich potrieb a priestoru. Navrhneme riešenie, ktoré presne zodpovedá vašej vízii.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="4" y="4" width="14" height="14" stroke="#b8945a" strokeWidth="1.5"/>
        <rect x="22" y="4" width="14" height="14" stroke="#b8945a" strokeWidth="1.5"/>
        <rect x="4" y="22" width="14" height="14" stroke="#b8945a" strokeWidth="1.5"/>
        <rect x="22" y="22" width="14" height="14" stroke="#b8945a" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Prémiové materiály",
    description: "Používame výhradne európske certifikované materiály — teak, tropické dreviny, anofilovaný hliník a ESG bezpečnostné sklo.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <circle cx="20" cy="20" r="14" stroke="#b8945a" strokeWidth="1.5"/>
        <circle cx="20" cy="20" r="7" stroke="#b8945a" strokeWidth="1.5"/>
        <circle cx="20" cy="20" r="2" fill="#b8945a"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Vlastná výroba",
    description: "Každá konštrukcia vzniká v našej výrobni na Slovensku. Kontrolujeme každý detail od prvého rezu po finálnu montáž.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M8 32V16l12-8 12 8v16" stroke="#b8945a" strokeWidth="1.5" strokeLinejoin="round"/>
        <rect x="15" y="22" width="10" height="10" stroke="#b8945a" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: "04",
    title: "Odborná montáž",
    description: "Naši certifikovaní montéri sú skúsení odborníci s viac ako 10-ročnou praxou. Pracujú čisto, rýchlo a s rešpektom k vášmu priestoru.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M20 6l12.12 6.76v13.48L20 33 7.88 26.24V12.76L20 6z" stroke="#b8945a" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M20 6v27M7.88 12.76l12.12 7.48L32.12 12.76" stroke="#b8945a" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: "05",
    title: "Záručný servis",
    description: "Poskytujeme 10-ročnú záruku na všetky konštrukcie a celoživotný pozáručný servis. Sme tu aj po realizácii.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M20 6c-7.73 0-14 6.27-14 14s6.27 14 14 14 14-6.27 14-14S27.73 6 20 6z" stroke="#b8945a" strokeWidth="1.5"/>
        <path d="M14 20l4 4 8-8" stroke="#b8945a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    num: "06",
    title: "Transparentnosť",
    description: "Žiadne skryté poplatky. Jasná cenová ponuka pred začatím prác. Komunikujeme otvorene v každom kroku projektu.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="8" y="10" width="24" height="20" rx="1" stroke="#b8945a" strokeWidth="1.5"/>
        <path d="M13 17h14M13 22h9" stroke="#b8945a" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function WhyUsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="preco-my" className="py-32 lg:py-48 bg-cream relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div>
            <motion.div
              className="flex items-center gap-4 mb-6"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="w-12 h-px bg-wood" />
              <span className="text-wood text-xs tracking-label uppercase font-medium">Prečo WOODSTEEL</span>
            </motion.div>
            <div className="overflow-hidden">
              <motion.h2
                className="font-display text-display-xl font-light text-charcoal"
                initial={{ y: 60, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Nie sme
                <br />
                len dodávateľ.
                <br />
                <span className="text-gradient">Sme partner.</span>
              </motion.h2>
            </div>
          </div>

          <motion.div
            className="flex flex-col justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-muted font-light text-lg leading-relaxed">
              Zakladáme si na dlhodobých vzťahoch so zákazníkmi. Každá realizácia
              je pre nás odrazom toho, čo je pre vás dôležité — a my to berieme vážne.
            </p>
          </motion.div>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.num}
              className="group bg-white p-8 hover:shadow-xl transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start justify-between mb-6">
                {pillar.icon}
                <span className="font-mono text-charcoal/20 text-sm">{pillar.num}</span>
              </div>
              <h3 className="font-semibold text-charcoal text-lg mb-3 tracking-tight">{pillar.title}</h3>
              <p className="text-muted font-light text-sm leading-relaxed">{pillar.description}</p>
              <div className="mt-6 w-8 h-px bg-wood scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA banner with gradient bg */}
        <motion.div
          className="mt-20 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.8 }}
        >
          <div className="relative h-72 overflow-hidden">
            {/* Rich gradient background */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(ellipse at 30% 50%, rgba(60,90,50,0.25) 0%, transparent 55%),
                  linear-gradient(160deg, #1a2818 0%, #0f1e0e 50%, #0a1208 100%)
                `,
              }}
            />
            {/* Grid texture */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: `linear-gradient(rgba(184,148,90,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(184,148,90,0.3) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to right, rgba(26,40,24,0.92) 40%, rgba(26,40,24,0.4) 100%)" }}
            />
            <div className="absolute inset-0 flex items-center px-10 lg:px-16">
              <div>
                <p className="text-wood text-xs tracking-label uppercase font-medium mb-3">Zavolajte nám</p>
                <a
                  href="tel:+421900000000"
                  className="font-display text-3xl lg:text-5xl font-light text-white hover:text-wood-light transition-colors duration-300"
                >
                  +421 900 000 000
                </a>
                <p className="text-white/40 text-sm mt-2 font-light">Bezplatná konzultácia · Po–Pia 8:00–17:00</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
