"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.4 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const scaleLine = {
  hidden: { opacity: 0, scaleX: 0 },
  show: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const bounce = {
  y: [0, 8, 0],
  transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Scroll indicator chevron                                           */
/* ------------------------------------------------------------------ */

function ScrollIndicator() {
  return (
    <motion.div
      id="hero-scroll-indicator"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.2, duration: 0.6 }}
    >
      <span className="text-xs uppercase tracking-widest text-[hsl(220,8%,55%)] font-[family-name:var(--font-body)]">
        Scroll
      </span>
      <motion.svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="hsl(15,45%,65%)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={bounce}
      >
        <path d="M6 9l6 6 6-6" />
      </motion.svg>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  HeroSection                                                        */
/* ------------------------------------------------------------------ */

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[hsl(220,15%,8%)]"
    >
      {/* ── Background image ── */}
      <Image
        src="/images/hero-bg.png"
        alt="Estudio de belleza Guapísima"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* ── Dark overlay gradient ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[hsl(220,15%,8%)] via-[hsl(220,15%,8%/0.55)] to-[hsl(220,15%,8%)]"
      />

      {/* ── Content ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        {/* Small label */}
        <motion.span
          variants={fadeUp}
          className="mb-4 text-xs uppercase tracking-[0.3em] text-[hsl(15,45%,65%)] font-[family-name:var(--font-body)]"
        >
          Estudio de Belleza
        </motion.span>

        {/* Main heading */}
        <motion.h1
          variants={fadeUp}
          className="text-gradient-gold text-6xl md:text-8xl lg:text-9xl font-[family-name:var(--font-display)] leading-none"
        >
          Guapísima
        </motion.h1>

        {/* Decorative rose gold line */}
        <motion.span
          variants={scaleLine}
          className="my-5 block h-px w-24 origin-center line-gold"
        />

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="text-xl italic text-[hsl(220,8%,55%)] font-[family-name:var(--font-accent)]"
        >
          Resaltamos tu belleza natural
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button id="hero-cta-reserva" href="/reservar" size="lg">
            Reserva Tu Cita
          </Button>

          <Button
            id="hero-cta-servicios"
            href="#servicios"
            variant="secondary"
            size="lg"
          >
            Nuestros Servicios
          </Button>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <ScrollIndicator />
    </section>
  );
}
