"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { GlassCard } from "@/components/ui/GlassCard";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const testimonials = [
  {
    id: "testimonial-maria",
    quote:
      "Increíble el resultado de mis extensiones. Se ven completamente naturales y el trato es excepcional.",
    name: "María G.",
    service: "Extensión Clásica",
    stars: 5,
  },
  {
    id: "testimonial-valentina",
    quote:
      "El lifting de pestañas cambió mi rutina de maquillaje. Me levanto lista para salir. ¡Las amo!",
    name: "Valentina R.",
    service: "Lifting de Pestañas",
    stars: 5,
  },
  {
    id: "testimonial-camila",
    quote:
      "Llevo más de un año viniendo y cada vez quedo más encantada. El ambiente es hermoso y relajante.",
    name: "Camila S.",
    service: "Clienta Frecuente",
    stars: 5,
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} de 5 estrellas`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          aria-hidden
          viewBox="0 0 20 20"
          className="h-4 w-4 fill-[hsl(15,45%,65%)]"
        >
          <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.44.91-5.32L2.27 6.62l5.34-.78L10 1z" />
        </svg>
      ))}
    </div>
  );
}

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 32"
      className={cn("h-8 w-10 fill-[hsl(15,45%,65%/0.15)]", className)}
    >
      <path d="M0 32V18.56C0 6.08 7.36 0.96 18.24 0l1.28 4.48C12.16 5.76 8.96 9.6 8.64 16H18v16H0zm22 0V18.56C22 6.08 29.36 0.96 40.24 0l1.28 4.48C34.16 5.76 30.96 9.6 30.64 16H40v16H22z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-[hsl(220,15%,8%)] py-24 md:py-32">
      {/* background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] -translate-y-1/3 translate-x-1/3 rounded-full bg-[hsl(15,45%,65%/0.03)] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* ---- Heading ---- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <motion.h2
            variants={headingVariants}
            className={cn(
              "text-3xl font-bold leading-tight md:text-4xl lg:text-5xl",
              "text-[hsl(30,15%,92%)] font-[family-name:var(--font-display)]",
            )}
          >
            Lo Que Dicen Nuestras Clientas
          </motion.h2>

          <motion.div variants={headingVariants}>
            <GoldDivider className="mt-6 max-w-xs" />
          </motion.div>
        </motion.div>

        {/* ---- Cards ---- */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <GlassCard
              key={t.id}
              id={t.id}
              delay={0.15 * i}
              className="relative flex flex-col gap-5"
            >
              {/* decorative quote */}
              <QuoteIcon className="absolute right-6 top-6" />

              {/* stars */}
              <StarRating count={t.stars} />

              {/* quote text */}
              <blockquote
                className={cn(
                  "text-base italic leading-relaxed",
                  "text-[hsl(30,15%,92%/0.8)] font-[family-name:var(--font-accent)]",
                )}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* author */}
              <div className="mt-auto border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-[hsl(30,15%,92%)] font-[family-name:var(--font-body)]">
                  {t.name}
                </p>
                <p className="text-xs text-[hsl(15,45%,65%)] font-[family-name:var(--font-body)]">
                  {t.service}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
