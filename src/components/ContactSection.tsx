"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const services = [
    "Bioklimatická pergola",
    "Drevená pergola",
    "Hliníková pergola",
    "Terasa / strecha",
    "Sklenený systém",
    "Komplexný dizajn",
    "Iné",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="py-32 lg:py-48 bg-deep-black relative overflow-hidden" ref={ref}>
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-10" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-wood/20 to-transparent" />
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-wood/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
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
              Kontakt
            </span>
            <div className="w-12 h-px bg-wood" />
          </motion.div>
          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-display-xl font-light text-white"
              initial={{ y: 60, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Začnime váš projekt
            </motion.h2>
          </div>
          <motion.p
            className="mt-6 text-white/40 font-light text-lg max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Bezplatná konzultácia do 24 hodín. Napíšte nám o svojom projekte
            a my sa vám ozveme čo najskôr.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: Contact info */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <div className="space-y-8">
              {[
                {
                  label: "Telefón",
                  value: "+421 900 000 000",
                  sub: "Po–Pia 8:00–17:00",
                  href: "tel:+421900000000",
                },
                {
                  label: "Email",
                  value: "info@woodsteel.sk",
                  sub: "Odpoveď do 24 hodín",
                  href: "mailto:info@woodsteel.sk",
                },
                {
                  label: "Showroom",
                  value: "Hlavná 1, 811 01",
                  sub: "Bratislava · SR",
                  href: "#",
                },
              ].map((item) => (
                <div key={item.label} className="group">
                  <p className="text-wood text-xs tracking-label uppercase font-medium mb-2">
                    {item.label}
                  </p>
                  <a
                    href={item.href}
                    className="text-white font-light text-lg hover:text-wood transition-colors duration-300 hover-line block"
                  >
                    {item.value}
                  </a>
                  <p className="text-white/30 text-sm font-light mt-1">{item.sub}</p>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-10 h-px bg-white/10" />

            {/* Social */}
            <div>
              <p className="text-wood text-xs tracking-label uppercase font-medium mb-4">
                Sledujte nás
              </p>
              <div className="flex gap-4">
                {["Instagram", "Facebook", "Pinterest", "Houzz"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/40 hover:border-wood hover:text-wood transition-all duration-300 text-xs"
                    title={s}
                  >
                    {s[0]}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            {submitted ? (
              <motion.div
                className="h-full flex flex-col items-center justify-center text-center py-20"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-16 h-16 border border-wood flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-wood" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-light text-white mb-3">
                  Ďakujeme!
                </h3>
                <p className="text-white/40 font-light">
                  Vaša správa bola odoslaná. Ozveme sa do 24 hodín.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name + email */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-white/40 text-xs tracking-wider uppercase mb-2 font-medium">
                      Vaše meno *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-transparent border-b border-white/20 focus:border-wood text-white font-light py-3 text-sm outline-none transition-colors duration-300 placeholder:text-white/20"
                      placeholder="Ján Novák"
                    />
                  </div>
                  <div>
                    <label className="block text-white/40 text-xs tracking-wider uppercase mb-2 font-medium">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-transparent border-b border-white/20 focus:border-wood text-white font-light py-3 text-sm outline-none transition-colors duration-300 placeholder:text-white/20"
                      placeholder="jan@priklad.sk"
                    />
                  </div>
                </div>

                {/* Phone + service */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/40 text-xs tracking-wider uppercase mb-2 font-medium">
                      Telefón
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-transparent border-b border-white/20 focus:border-wood text-white font-light py-3 text-sm outline-none transition-colors duration-300 placeholder:text-white/20"
                      placeholder="+421 9XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label className="block text-white/40 text-xs tracking-wider uppercase mb-2 font-medium">
                      Záujem o
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-deep-black border-b border-white/20 focus:border-wood text-white/60 font-light py-3 text-sm outline-none transition-colors duration-300 cursor-pointer"
                    >
                      <option value="">Vyberte produkt</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-charcoal">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white/40 text-xs tracking-wider uppercase mb-2 font-medium">
                    Správa
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border-b border-white/20 focus:border-wood text-white font-light py-3 text-sm outline-none transition-colors duration-300 resize-none placeholder:text-white/20"
                    placeholder="Popíšte váš projekt, rozmer terasy, preferencie materiálov..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4">
                  <p className="text-white/20 text-xs font-light">
                    Odoslaním súhlasíte so spracovaním osobných údajov.
                  </p>
                  <button
                    type="submit"
                    className="group flex items-center gap-3 bg-wood text-white px-10 py-4 text-sm font-medium tracking-widest uppercase hover:bg-wood-light transition-all duration-300 flex-shrink-0"
                  >
                    Odoslať správu
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
