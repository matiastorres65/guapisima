"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function PromoSection() {
  return (
    <section className="relative overflow-hidden bg-[hsl(220,15%,8%)] py-16 md:py-20">
      {/* background gradient accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 h-full w-2/3 bg-gradient-to-r from-[hsl(15,45%,65%/0.04)] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-full w-1/2 bg-gradient-to-l from-[hsl(15,45%,65%/0.03)] to-transparent"
      />

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className={cn(
          "relative mx-auto max-w-6xl px-6 lg:px-8",
          "rounded-3xl border border-[hsl(15,45%,65%/0.15)]",
          "bg-gradient-to-br from-white/[0.04] via-[hsl(220,15%,10%)] to-[hsl(220,15%,8%)]",
          "p-8 md:p-12 lg:p-16",
        )}
      >
        {/* subtle rose gold line at the top */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[hsl(15,45%,65%/0.4)] to-transparent"
        />

        <div className="flex flex-col items-center gap-10 lg:flex-row lg:justify-between">
          {/* ---- Left: Offer details ---- */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* badge */}
            <motion.span
              variants={itemVariants}
              className={cn(
                "mb-4 inline-block rounded-full px-4 py-1.5",
                "border border-[hsl(15,45%,65%/0.3)] bg-[hsl(15,45%,65%/0.1)]",
                "text-xs font-bold uppercase tracking-widest text-[hsl(15,45%,65%)]",
                "font-[family-name:var(--font-body)]",
              )}
            >
              Oferta Especial
            </motion.span>

            {/* service name */}
            <motion.h2
              variants={itemVariants}
              className={cn(
                "mb-3 text-3xl font-bold md:text-4xl lg:text-5xl",
                "text-[hsl(30,15%,92%)] font-[family-name:var(--font-display)]",
              )}
            >
              Extensión Clásica
            </motion.h2>

            {/* pricing */}
            <motion.div
              variants={itemVariants}
              className="flex items-baseline gap-3"
            >
              <span className="text-4xl font-extrabold text-[hsl(15,45%,65%)] font-[family-name:var(--font-display)] md:text-5xl">
                {formatPrice(19990)}
              </span>
              <span className="text-lg text-[hsl(30,15%,92%/0.4)] line-through font-[family-name:var(--font-body)]">
                {formatPrice(30000)}
              </span>
            </motion.div>
          </div>

          {/* ---- Right: CTA ---- */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-4 text-center"
          >
            <p
              className={cn(
                "text-xl font-semibold md:text-2xl",
                "text-[hsl(30,15%,92%)] font-[family-name:var(--font-accent)] italic",
              )}
            >
              Yo Quiero Mi Promoción ♡
            </p>

            {/* urgency text */}
            <motion.p
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-xs font-semibold uppercase tracking-widest text-[hsl(15,45%,65%/0.8)] font-[family-name:var(--font-body)]"
            >
              Pocos Cupos Disponibles
            </motion.p>

            {/* CTA button with pulsing glow */}
            <div className="relative">
              {/* pulsing glow ring */}
              <motion.div
                aria-hidden
                animate={{
                  boxShadow: [
                    "0 0 0 0 hsl(15 45% 65% / 0.3)",
                    "0 0 0 14px hsl(15 45% 65% / 0)",
                  ],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="absolute inset-0 rounded-2xl"
              />

              <Button
                id="btn-promo-reserva"
                href="#contacto"
                size="lg"
                className="relative text-base font-bold uppercase tracking-wide"
              >
                Reserva Ya
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
