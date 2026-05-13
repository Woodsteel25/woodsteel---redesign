"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const reviews = [
  {
    id: 1,
    author: "Mgr. Peter Kováč",
    location: "Bratislava",
    project: "Bioklimatická pergola",
    rating: 5,
    text: "WOODSTEEL predčil naše očakávania. Od prvej konzultácie cez návrh až po montáž — profesionalita na každom kroku. Pergola vyzerá presne ako z katalógu, len lepšie.",
    avatar: "PK",
  },
  {
    id: 2,
    author: "Ing. Monika Novotná",
    location: "Trnava",
    project: "Hliníková pergola + sklenené zábradlie",
    rating: 5,
    text: "Spolupráca s WOODSTEEL bola radosť. Poradili nám s materiálmi, rešpektovali náš rozpočet a dodali v dohodnutom termíne. Záhrada je teraz miesto, kde chceme tráviť každý večer.",
    avatar: "MN",
  },
  {
    id: 3,
    author: "Bc. Rastislav Horváth",
    location: "Nitra",
    project: "Drevená terasa + pergola",
    rating: 5,
    text: "Výnimočná kvalita spracovania. Teak vyzerá nádherné a cítiť, že s materiálom pracujú ľudia, ktorí tomu rozumejú. Odporúčam všetkým, ktorí hľadajú prémiové riešenie.",
    avatar: "RH",
  },
  {
    id: 4,
    author: "Andrea Šimková",
    location: "Košice",
    project: "Zimná záhrada",
    rating: 5,
    text: "Zimná záhrada od WOODSTEEL je najlepšia investícia do nášho domu. Kvalita skla, presnosť detailov — na ničom sa nešetrilo. Sme absolútne spokojní.",
    avatar: "AŠ",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "fill-wood text-wood" : "fill-none text-wood/30"}`}
          viewBox="0 0 20 20"
        >
          <path
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
          />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section id="recenzie" className="py-32 lg:py-48 bg-white" ref={ref}>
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
              Hodnotenia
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
              Čo hovoria naši klienti
            </motion.h2>
          </div>
        </div>

        {/* Large featured review */}
        <div className="grid lg:grid-cols-12 gap-8 mb-12">
          {/* Sidebar navigation */}
          <motion.div
            className="lg:col-span-3 flex lg:flex-col gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {reviews.map((r, i) => (
              <button
                key={r.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-3 p-3 text-left transition-all duration-300 ${
                  active === i
                    ? "bg-charcoal text-white"
                    : "hover:bg-cream text-charcoal"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${
                    active === i ? "bg-wood text-white" : "bg-wood/20 text-wood"
                  }`}
                >
                  {r.avatar}
                </div>
                <div className="hidden lg:block">
                  <p className={`text-xs font-medium ${active === i ? "text-white" : "text-charcoal"}`}>
                    {r.author.split(" ").pop()}
                  </p>
                  <p className={`text-xs ${active === i ? "text-white/50" : "text-muted"}`}>
                    {r.location}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>

          {/* Review content */}
          <motion.div
            className="lg:col-span-9 bg-cream p-10 lg:p-16"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Quote mark */}
                <div className="font-display text-8xl text-wood/20 leading-none mb-4">&ldquo;</div>

                <StarRating rating={reviews[active].rating} />

                <p className="font-display text-2xl lg:text-3xl font-light text-charcoal leading-relaxed mt-6 mb-8">
                  {reviews[active].text}
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full bg-wood flex items-center justify-center text-white font-medium text-sm"
                  >
                    {reviews[active].avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">{reviews[active].author}</p>
                    <p className="text-muted text-sm font-light">
                      {reviews[active].location} · {reviews[active].project}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Trust bar */}
        <motion.div
          className="border-t border-charcoal/10 pt-12 flex flex-col sm:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {["PK", "MN", "RH", "AŠ"].map((a, i) => (
                <div
                  key={a}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-wood to-wood-dark flex items-center justify-center text-white text-xs font-medium border-2 border-white"
                  style={{ zIndex: 4 - i }}
                >
                  {a[0]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 fill-wood text-wood" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
                <span className="text-charcoal font-semibold text-sm ml-1">5.0</span>
              </div>
              <p className="text-muted text-xs">Hodnotenie od 127 zákazníkov</p>
            </div>
          </div>

          <div className="flex gap-6 text-xs text-muted">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-wood" />
              Google Reviews: 4.9★
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-wood" />
              Houzz: 5.0★
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-wood" />
              Facebook: 4.8★
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
