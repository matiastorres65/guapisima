"use client";

import { type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  /** Card contents */
  children: ReactNode;
  /** Additional Tailwind classes */
  className?: string;
  /** Delay the entrance animation (seconds) */
  delay?: number;
  /** Disable the hover lift effect */
  disableHover?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function GlassCard({
  children,
  className,
  delay = 0,
  disableHover = false,
  ...rest
}: GlassCardProps) {
  return (
    <motion.div
      /* ---- entrance ---- */
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      /* ---- hover ---- */
      {...(!disableHover && {
        whileHover: {
          scale: 1.02,
          transition: { type: "spring", stiffness: 300, damping: 20 },
        },
      })}
      className={cn(
        /* glass surface */
        "rounded-2xl bg-white/5 backdrop-blur-xl",
        /* border */
        "border border-white/10",
        "transition-[border-color,box-shadow] duration-300",
        "hover:border-[hsl(15,45%,65%/0.25)]",
        "hover:shadow-[0_0_32px_-8px_hsl(15,45%,65%/0.12)]",
        /* spacing */
        "p-6 md:p-8",
        className,
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
