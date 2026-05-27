"use client";

import { motion } from "framer-motion";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { ServiceCard, type ServiceCardProps } from "@/components/sections/ServiceCard";

/* ------------------------------------------------------------------ */
/*  Services data                                                      */
/* ------------------------------------------------------------------ */

const services: ServiceCardProps[] = [
  {
    name: "Extensión Clásicas",
    description: "Pestañas pelo a pelo para un look natural y elegante. Técnica premium con materiales de alta calidad.",
    price: 19990,
    originalPrice: 30000,
    image: "/images/services/extension-clasica.png",
    slug: "extension-clasica",
    duration: "90 min",
    featured: true,
  },
  {
    name: "Lash Lifting",
    description: "Incluye: Keratina + Hidratante + Tinte. Realza tus pestañas naturales con efecto curvado duradero.",
    price: 19990,
    image: "/images/services/lifting-pestanas.png",
    slug: "lash-lifting",
    duration: "60 min",
    featured: true,
  },
  {
    name: "Diseño de Cejas",
    description: "Incluye: Depilación + Pigmentación con henna. Define y enmarca tu mirada con un diseño personalizado.",
    price: 19990,
    image: "/images/services/lifting-pestanas.png",
    slug: "diseno-cejas",
    duration: "45 min",
    featured: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const sectionHeader = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const cardContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="relative overflow-hidden bg-[hsl(220,15%,8%)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* ── Section heading ── */}
        <motion.div
          variants={sectionHeader}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <motion.span
            variants={fadeUp}
            className="mb-3 text-xs uppercase tracking-[0.3em] text-[hsl(15,45%,65%)] font-[family-name:var(--font-body)]"
          >
            Nuestros Servicios
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-[hsl(30,15%,92%)]"
          >
            Tratamientos de Belleza
          </motion.h2>

          <motion.div variants={fadeUp} className="mt-4 w-full max-w-sm">
            <GoldDivider />
          </motion.div>
        </motion.div>

        {/* ── Services grid ── */}
        <motion.div
          variants={cardContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div key={service.slug} variants={cardItem}>
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
