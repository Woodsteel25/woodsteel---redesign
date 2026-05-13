"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "O nás", href: "#o-nas" },
  { label: "Pergoly", href: "#pergoly" },
  { label: "Strešné systémy", href: "#strechy" },
  { label: "Sklenené systémy", href: "#sklo" },
  { label: "Realizácie", href: "#realizacie" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 400);
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass bg-white/90 border-b border-black/5 shadow-sm"
            : "bg-transparent"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 relative">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <rect x="2" y="2" width="13" height="13" fill={scrolled || isOpen ? "#0a0a0a" : "#ffffff"} />
                <rect x="17" y="2" width="13" height="13" fill="#b8945a" />
                <rect x="2" y="17" width="13" height="13" fill="#b8945a" />
                <rect x="17" y="17" width="13" height="13" fill={scrolled || isOpen ? "#0a0a0a" : "#ffffff"} />
              </svg>
            </div>
            <span
              className={`font-display font-semibold text-xl tracking-[0.15em] uppercase transition-colors duration-300 ${
                scrolled ? "text-charcoal" : "text-white"
              }`}
            >
              WOODSTEEL
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`text-sm font-light tracking-wider hover-line transition-colors duration-300 ${
                  scrolled ? "text-charcoal/70 hover:text-charcoal" : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleLinkClick("#kontakt")}
              className={`hidden lg:block text-sm font-medium tracking-widest uppercase px-6 py-2.5 border transition-all duration-300 ${
                scrolled
                  ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-charcoal"
              }`}
            >
              Kontakt
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
              aria-label="Menu"
            >
              <span
                className={`block h-px w-7 transition-all duration-400 ${
                  isOpen
                    ? "rotate-45 translate-y-[5px] bg-charcoal"
                    : scrolled
                    ? "bg-charcoal"
                    : "bg-white"
                }`}
              />
              <span
                className={`block h-px transition-all duration-400 ${
                  isOpen ? "w-0 opacity-0 bg-charcoal" : "w-5 " + (scrolled ? "bg-charcoal" : "bg-white")
                }`}
              />
              <span
                className={`block h-px w-7 transition-all duration-400 ${
                  isOpen
                    ? "-rotate-45 -translate-y-[5px] bg-charcoal"
                    : scrolled
                    ? "bg-charcoal"
                    : "bg-white"
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-cream flex flex-col"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Background accent */}
            <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-wood/10 to-transparent pointer-events-none" />

            <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto px-8 lg:px-16 w-full pt-24">
              <div className="mb-12">
                <p className="text-xs tracking-label text-wood uppercase font-medium">Navigácia</p>
                <div className="mt-1 w-12 h-px bg-wood" />
              </div>

              <nav className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.1 + i * 0.07,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="group flex items-center gap-6 py-3 w-full text-left"
                    >
                      <span className="text-xs text-wood/60 font-mono w-6">
                        0{i + 1}
                      </span>
                      <span className="font-display text-display-lg font-light text-charcoal group-hover:text-wood transition-colors duration-300">
                        {link.label}
                      </span>
                      <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M5 12H19M13 6l6 6-6 6" stroke="#b8945a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </button>
                    <div className="h-px bg-charcoal/10 ml-12" />
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <div>
                  <p className="text-xs tracking-label text-wood uppercase font-medium mb-2">Telefón</p>
                  <a href="tel:+421900000000" className="text-charcoal font-light hover-line">
                    +421 900 000 000
                  </a>
                </div>
                <div className="w-px h-8 bg-charcoal/20 hidden sm:block" />
                <div>
                  <p className="text-xs tracking-label text-wood uppercase font-medium mb-2">Email</p>
                  <a href="mailto:info@woodsteel.sk" className="text-charcoal font-light hover-line">
                    info@woodsteel.sk
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Bottom bar */}
            <div className="max-w-7xl mx-auto px-8 lg:px-16 w-full py-8 flex items-center justify-between border-t border-charcoal/10">
              <p className="text-xs text-charcoal/40">© 2024 WOODSTEEL s.r.o.</p>
              <div className="flex items-center gap-6">
                {["Instagram", "Facebook", "Houzz"].map((s) => (
                  <a key={s} href="#" className="text-xs text-charcoal/40 hover:text-wood transition-colors duration-300 hover-line">
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
