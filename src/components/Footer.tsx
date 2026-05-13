"use client";

import Link from "next/link";

const footerLinks = {
  produkty: [
    { label: "Bioklimatické pergoly", href: "#pergoly" },
    { label: "Drevené pergoly", href: "#pergoly" },
    { label: "Hliníkové pergoly", href: "#pergoly" },
    { label: "Strešné systémy", href: "#strechy" },
    { label: "Sklenené systémy", href: "#sklo" },
    { label: "Zimné záhrady", href: "#sklo" },
  ],
  spolocnost: [
    { label: "O nás", href: "#o-nas" },
    { label: "Realizácie", href: "#realizacie" },
    { label: "Recenzie", href: "#recenzie" },
    { label: "Showroom", href: "#kontakt" },
    { label: "Kariéra", href: "#" },
    { label: "Blog", href: "#" },
  ],
  sluzby: [
    { label: "Bezplatná konzultácia", href: "#kontakt" },
    { label: "3D vizualizácia", href: "#kontakt" },
    { label: "Meranie a projekt", href: "#kontakt" },
    { label: "Montáž", href: "#kontakt" },
    { label: "Servis a údržba", href: "#kontakt" },
  ],
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-deep-black border-t border-white/5">
      {/* Pre-footer CTA */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-wood text-xs tracking-label uppercase font-medium mb-3">
              Začnite dnes
            </p>
            <h3 className="font-display text-3xl lg:text-4xl font-light text-white">
              Premeniť váš vonkajší priestor?
            </h3>
          </div>
          <button
            onClick={() => document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })}
            className="group flex-shrink-0 flex items-center gap-3 border border-wood text-wood px-8 py-4 text-sm font-medium tracking-widest uppercase hover:bg-wood hover:text-white transition-all duration-300"
          >
            Kontaktovať nás
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-3">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-7 h-7">
                <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                  <rect x="2" y="2" width="13" height="13" fill="#ffffff" />
                  <rect x="17" y="2" width="13" height="13" fill="#b8945a" />
                  <rect x="2" y="17" width="13" height="13" fill="#b8945a" />
                  <rect x="17" y="17" width="13" height="13" fill="#ffffff" />
                </svg>
              </div>
              <span className="font-display font-semibold text-lg tracking-[0.15em] uppercase text-white">
                WOODSTEEL
              </span>
            </div>

            <p className="text-white/30 font-light text-sm leading-relaxed mb-8 max-w-[240px]">
              Prémiové riešenia pre vonkajší priestor. Pergoly, terasy a sklenené
              systémy navrhnuté pre slovenské podmienky.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {["IG", "FB", "PT", "HZ"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/30 hover:border-wood hover:text-wood transition-all duration-300 text-xs"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="col-span-1 lg:col-span-3 lg:col-start-4">
            <h4 className="text-white/60 text-xs tracking-widest uppercase font-medium mb-6">
              Produkty
            </h4>
            <ul className="space-y-3">
              {footerLinks.produkty.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/30 text-sm font-light hover:text-wood transition-colors duration-300 hover-line"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-white/60 text-xs tracking-widest uppercase font-medium mb-6">
              Spoločnosť
            </h4>
            <ul className="space-y-3">
              {footerLinks.spolocnost.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/30 text-sm font-light hover:text-wood transition-colors duration-300 hover-line"
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.href.startsWith("#")) {
                        document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-white/60 text-xs tracking-widest uppercase font-medium mb-6">
              Kontakt
            </h4>
            <ul className="space-y-4">
              <li>
                <p className="text-white/20 text-xs uppercase tracking-wider mb-1">Telefón</p>
                <a href="tel:+421900000000" className="text-white/50 text-sm font-light hover:text-wood transition-colors duration-300">
                  +421 900 000 000
                </a>
              </li>
              <li>
                <p className="text-white/20 text-xs uppercase tracking-wider mb-1">Email</p>
                <a href="mailto:info@woodsteel.sk" className="text-white/50 text-sm font-light hover:text-wood transition-colors duration-300">
                  info@woodsteel.sk
                </a>
              </li>
              <li>
                <p className="text-white/20 text-xs uppercase tracking-wider mb-1">Adresa</p>
                <p className="text-white/50 text-sm font-light">
                  Hlavná 1, 811 01<br />Bratislava, Slovensko
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs font-light">
            © 2024 WOODSTEEL s.r.o. · Všetky práva vyhradené
          </p>
          <div className="flex items-center gap-6 text-white/20 text-xs">
            <a href="#" className="hover:text-wood transition-colors duration-300">
              Ochrana osobných údajov
            </a>
            <a href="#" className="hover:text-wood transition-colors duration-300">
              Obchodné podmienky
            </a>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 border border-white/10 flex items-center justify-center hover:border-wood hover:text-wood transition-all duration-300"
              aria-label="Scroll to top"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 10V2M2 6l4-4 4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
