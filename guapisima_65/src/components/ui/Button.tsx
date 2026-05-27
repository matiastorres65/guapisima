"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Variant & size maps                                                */
/* ------------------------------------------------------------------ */

const variantStyles = {
  primary: [
    "bg-[hsl(15,45%,65%)] text-[hsl(220,15%,8%)] font-semibold",
    "shadow-[0_0_0_0_hsl(15,45%,65%/0)]",
    "hover:shadow-[0_0_24px_4px_hsl(15,45%,65%/0.35)]",
    "active:shadow-[0_0_12px_2px_hsl(15,45%,65%/0.25)]",
  ].join(" "),

  secondary: [
    "border border-[hsl(15,45%,65%/0.5)] text-[hsl(15,45%,65%)] bg-transparent",
    "hover:bg-[hsl(15,45%,65%/0.1)] hover:border-[hsl(15,45%,65%)]",
  ].join(" "),

  ghost: [
    "bg-transparent text-[hsl(15,45%,65%)]",
    "relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0",
    "after:bg-[hsl(15,45%,65%)] after:transition-all after:duration-300",
    "hover:after:w-full",
  ].join(" "),
} as const;

const sizeStyles = {
  sm: "px-4 py-2 text-sm rounded-lg gap-1.5",
  md: "px-6 py-3 text-base rounded-xl gap-2",
  lg: "px-8 py-4 text-lg rounded-2xl gap-2.5",
} as const;

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type Variant = keyof typeof variantStyles;
type Size = keyof typeof sizeStyles;

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
}

type MotionButtonProps = ButtonBaseProps &
  Omit<HTMLMotionProps<"button">, keyof ButtonBaseProps>;

type MotionAnchorProps = ButtonBaseProps &
  Omit<HTMLMotionProps<"a">, keyof ButtonBaseProps> & { href: string };

export type ButtonProps = MotionButtonProps | MotionAnchorProps;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

const MotionLink = motion.create(Link);

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(
    { variant = "primary", size = "md", href, className, children, ...rest },
    ref,
  ) {
    const classes = cn(
      "inline-flex items-center justify-center font-[family-name:var(--font-body)]",
      "transition-colors duration-300 cursor-pointer select-none",
      "disabled:opacity-50 disabled:pointer-events-none",
      variantStyles[variant],
      sizeStyles[size],
      className,
    );

    const motionProps = {
      whileHover: { scale: 1.03 },
      whileTap: { scale: 0.97 },
      transition: { type: "spring" as const, stiffness: 400, damping: 20 },
    };

    if (href) {
      return (
        <MotionLink
          id={`btn-link-${href.replace(/[^a-zA-Z0-9]/g, "-")}`}
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...motionProps}
          {...(rest as Omit<HTMLMotionProps<"a">, "className">)}
        >
          {children}
        </MotionLink>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...motionProps}
        {...(rest as Omit<HTMLMotionProps<"button">, "className">)}
      >
        {children}
      </motion.button>
    );
  },
);

Button.displayName = "Button";
export { Button };
