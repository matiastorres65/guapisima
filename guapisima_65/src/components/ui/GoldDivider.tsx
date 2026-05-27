"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface GoldDividerProps {
  /** Show a small diamond ornament in the centre */
  showIcon?: boolean;
  /** Additional Tailwind classes for the wrapper */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Ornament (small diamond / lash icon)                               */
/* ------------------------------------------------------------------ */

function DiamondIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3 w-3 shrink-0 fill-[hsl(15,45%,65%)]"
    >
      <path d="M8 0l3 8-3 8-3-8z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function GoldDivider({ showIcon = true, className }: GoldDividerProps) {
  return (
    <motion.div
      role="separator"
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
      className={cn(
        "flex w-full items-center justify-center gap-4 py-4",
        className,
      )}
    >
      {/* left line */}
      <span
        className={cn(
          "h-px flex-1",
          "bg-gradient-to-r from-transparent via-[hsl(15,45%,65%/0.6)] to-[hsl(15,45%,65%/0.15)]",
        )}
      />

      {/* centre ornament */}
      {showIcon && (
        <motion.span
          initial={{ rotate: 45, opacity: 0 }}
          whileInView={{ rotate: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <DiamondIcon />
        </motion.span>
      )}

      {/* right line */}
      <span
        className={cn(
          "h-px flex-1",
          "bg-gradient-to-l from-transparent via-[hsl(15,45%,65%/0.6)] to-[hsl(15,45%,65%/0.15)]",
        )}
      />
    </motion.div>
  );
}
