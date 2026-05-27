"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useTransform,
  motion,
  animate,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface AnimatedCounterProps {
  /** The target number to count towards */
  target: number;
  /** Duration of the counting animation in seconds */
  duration?: number;
  /** Text shown before the number (e.g. "$") */
  prefix?: string;
  /** Text shown after the number (e.g. "+", "%") */
  suffix?: string;
  /** Format the number as Chilean pesos using formatPrice */
  asCurrency?: boolean;
  /** Additional Tailwind classes */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function AnimatedCounter({
  target,
  duration = 2,
  prefix = "",
  suffix = "",
  asCurrency = false,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  /* Kick off animation when the element enters the viewport */
  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionValue, target, {
      duration,
      ease: [0.22, 1, 0.36, 1] as const,
    });

    return () => controls.stop();
  }, [isInView, motionValue, target, duration]);

  /* Keep the DOM text in sync with the motion value */
  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      if (!ref.current) return;
      const formatted = asCurrency ? formatPrice(latest) : latest.toLocaleString("es-CL");
      ref.current.textContent = `${prefix}${formatted}${suffix}`;
    });

    return () => unsubscribe();
  }, [rounded, prefix, suffix, asCurrency]);

  return (
    <motion.span
      ref={ref}
      aria-label={`${prefix}${asCurrency ? formatPrice(target) : target.toLocaleString("es-CL")}${suffix}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "tabular-nums font-[family-name:var(--font-display)] text-[hsl(30,15%,92%)]",
        className,
      )}
    >
      {prefix}0{suffix}
    </motion.span>
  );
}
