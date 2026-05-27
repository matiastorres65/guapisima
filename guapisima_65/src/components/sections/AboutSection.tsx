"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const stats = [
  { target: 2000, prefix: "+", suffix: "", label: "Clientas Felices" },
  { target: 5, prefix: "+", suffix: "", label: "Años de Experiencia" },
  { target: 100, prefix: "", suffix: "%", label: "Satisfacción" },
] as const;

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const frameVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.3 },
  },
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function AboutSection() {
  return (
    <section
      id="nosotras"
      className="relative overflow-hidden bg-[hsl(220,15%,8%)] py-24 md:py-32"
    >
      {/* subtle background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-[hsl(15,45%,65%/0.04)] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* ---- Text column ---- */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col"
          >
            {/* label */}
            <motion.span
              variants={itemVariants}
              className={cn(
                "mb-4 text-xs font-semibold uppercase tracking-widest",
                "text-[hsl(15,45%,65%)] font-[family-name:var(--font-body)]",
              )}
            >
              Sobre Nosotras
            </motion.span>

            {/* heading */}
            <motion.h2
              variants={itemVariants}
              className={cn(
                "text-3xl font-bold leading-tight md:text-4xl lg:text-5xl",
                "text-[hsl(30,15%,92%)] font-[family-name:var(--font-display)]",
              )}
            >
              Tu Belleza, Nuestra Pasión
            </motion.h2>

            <motion.div variants={itemVariants}>
              <GoldDivider className="my-6 max-w-xs" />
            </motion.div>

            {/* paragraphs */}
            <motion.p
              variants={itemVariants}
              className="mb-4 max-w-lg text-base leading-relaxed text-[hsl(30,15%,92%/0.7)] font-[family-name:var(--font-body)]"
            >
              En Guapísima, creemos que cada mirada cuenta una historia. Nuestro
              estudio de belleza está dedicado a resaltar tu belleza natural con
              técnicas de última generación y productos premium.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mb-10 max-w-lg text-base leading-relaxed text-[hsl(30,15%,92%/0.7)] font-[family-name:var(--font-body)]"
            >
              Con más de 5 años de experiencia, nuestro equipo de profesionales
              certificadas se especializa en extensiones de pestañas, lifting y
              diseño de cejas, ofreciendo resultados que superan expectativas.
            </motion.p>

            {/* stats row */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center lg:items-start lg:text-left"
                >
                  <AnimatedCounter
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    className="text-2xl font-bold md:text-3xl"
                  />
                  <span className="mt-1 text-xs uppercase tracking-wider text-[hsl(30,15%,92%/0.5)] font-[family-name:var(--font-body)]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ---- Decorative column ---- */}
          <motion.div
            variants={frameVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative mx-auto flex aspect-[4/5] w-full max-w-md items-center justify-center lg:mx-0"
          >
            {/* outer frame */}
            <div
              className={cn(
                "absolute inset-0 rounded-3xl",
                "border border-[hsl(15,45%,65%/0.25)]",
                "translate-x-4 translate-y-4",
              )}
            />

            {/* inner frame / placeholder */}
            <div
              className={cn(
                "relative h-full w-full overflow-hidden rounded-3xl",
                "border border-[hsl(15,45%,65%/0.15)]",
                "bg-gradient-to-br from-[hsl(15,45%,65%/0.08)] via-[hsl(220,15%,12%)] to-[hsl(220,15%,8%)]",
              )}
            >
              {/* abstract rose gold accent */}
              <div
                aria-hidden
                className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[hsl(15,45%,65%/0.12)] blur-2xl"
              />
              <div
                aria-hidden
                className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[hsl(15,45%,65%/0.08)] blur-3xl"
              />

              {/* centre ornament */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  aria-hidden
                  viewBox="0 0 120 120"
                  className="h-24 w-24 text-[hsl(15,45%,65%/0.2)]"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="35"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                  <path
                    d="M60 10 L60 110 M10 60 L110 60"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.5"
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
