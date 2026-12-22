"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/content";
import { SocialLinks } from "./SocialLinks";

const links = [
  { href: "#propuestas", label: "Propuestas" },
  { href: "#historia", label: "Andrea" },
  { href: "#galeria", label: "Galería" },
  { href: "#jornada-electoral", label: "Jornada electoral" },
  { href: "#preguntas-frecuentes", label: "Preguntas" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-white/90 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#inicio" className="flex items-center gap-2 font-display text-lg font-semibold text-navy-900">
          <span className="inline-block h-2 w-2 rounded-full bg-gold-500" />
          {site.candidate}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6 text-sm font-medium text-navy-800">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-gold-500">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <SocialLinks className="text-navy-900" iconClassName="h-[18px] w-[18px]" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 md:hidden"
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform ${
                open ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform ${
                open ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-navy-900/10 bg-white md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4 text-base font-medium text-navy-800">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-2 py-2.5 transition-colors hover:bg-navy-900/5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="px-8 pb-5">
              <SocialLinks className="text-navy-900" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
