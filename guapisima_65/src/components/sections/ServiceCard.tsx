"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { cn, formatPrice } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface ServiceCardProps {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  slug: string;
  duration: string;
  featured?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Clock icon (inline SVG)                                            */
/* ------------------------------------------------------------------ */

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-4 w-4", className)}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function ServiceCard({
  name,
  description,
  price,
  originalPrice,
  image,
  slug,
  duration,
  featured = false,
}: ServiceCardProps) {
  return (
    <motion.article
      id={`service-card-${slug}`}
      whileHover={{ scale: 1.02, boxShadow: "0 8px 40px hsl(15 45% 65% / 0.12)" }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl",
        "bg-white/5 backdrop-blur-lg border border-white/[0.08]",
        "transition-colors duration-300",
      )}
    >
      {/* ── Image ── */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Overlay gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[hsl(220,15%,8%)] via-[hsl(220,15%,8%/0.3)] to-transparent"
        />

        {/* Featured badge */}
        {featured && (
          <span
            className={cn(
              "absolute top-4 right-4 z-10 rounded-full px-3 py-1",
              "bg-[hsl(15,45%,65%)] text-[hsl(220,15%,8%)]",
              "text-[10px] font-bold uppercase tracking-wider",
              "font-[family-name:var(--font-body)]",
            )}
          >
            Oferta
          </span>
        )}
      </div>

      {/* ── Content ── */}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        {/* Name */}
        <h3 className="text-xl font-[family-name:var(--font-display)] text-[hsl(30,15%,92%)]">
          {name}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed text-[hsl(220,8%,55%)] font-[family-name:var(--font-body)]">
          {description}
        </p>

        {/* Price + duration row */}
        <div className="mt-auto flex items-end justify-between pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold text-[hsl(15,45%,65%)] font-[family-name:var(--font-body)]">
              {formatPrice(price)}
            </span>
            {originalPrice && (
              <span className="text-sm text-[hsl(220,8%,40%)] line-through font-[family-name:var(--font-body)]">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-[hsl(220,8%,55%)]">
            <ClockIcon />
            <span className="text-xs font-[family-name:var(--font-body)]">
              {duration}
            </span>
          </div>
        </div>

        {/* CTA */}
        <Button
          id={`service-cta-${slug}`}
          href={`/reservar?servicio=${slug}`}
          variant="secondary"
          size="sm"
          className="mt-3 w-full"
        >
          Reserva Ya
        </Button>
      </div>
    </motion.article>
  );
}
