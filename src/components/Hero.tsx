"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "./Container";
import { site } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-navy-950 pb-20 pt-16 sm:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-navy-600/30 blur-3xl"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="order-2 lg:order-1">
          <motion.span
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400"
          >
            {site.office}
          </motion.span>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            {site.candidate}
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-3 text-lg font-medium text-gold-300"
          >
            {site.party}
          </motion.p>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-lg text-balance font-display text-2xl italic text-white/90 sm:text-3xl"
          >
            «{site.slogan}»
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#propuestas"
              className="rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03] hover:bg-gold-400"
            >
              Ver propuestas
            </a>
            <a
              href="#galeria"
              className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
            >
              Conocer la campaña
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none"
        >
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-gold-400/50 sm:translate-x-5 sm:translate-y-5" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40">
            <Image
              src="/media/images/hero-retrato-vertical.jpg"
              alt="Andrea Solís, candidata de Acuerdo Local, frente al palacio municipal de Santa Aurora"
              fill
              priority
              sizes="(min-width: 1024px) 420px, 320px"
              className="object-cover"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
