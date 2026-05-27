"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/firebase/auth";

interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Nosotras", href: "/#nosotras" },
  { label: "Contacto", href: "/#contacto" },
];

const CTA_LINK: NavLink = {
  label: "Reservar",
  href: "/reservar",
  isExternal: true,
};

/* ─── Hamburger icon (three-line → X morph) ─── */
function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  const sharedClasses =
    "block h-[2px] w-6 rounded-full bg-[hsl(30,15%,92%)] transition-all duration-300 ease-in-out";

  return (
    <div className="flex h-5 w-6 flex-col items-center justify-between">
      <span
        className={cn(
          sharedClasses,
          isOpen && "translate-y-[9px] rotate-45"
        )}
      />
      <span
        className={cn(
          sharedClasses,
          isOpen && "scale-x-0 opacity-0"
        )}
      />
      <span
        className={cn(
          sharedClasses,
          isOpen && "-translate-y-[9px] -rotate-45"
        )}
      />
    </div>
  );
}

/* ─── Mobile nav overlay ─── */
const overlayVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
};

const panelVariants = {
  closed: { x: "100%" },
  open: {
    x: 0,
    transition: { type: "spring" as const, damping: 28, stiffness: 260 },
  },
  exit: {
    x: "100%",
    transition: { type: "tween" as const, duration: 0.25 },
  },
};

const linkItemVariants = {
  closed: { opacity: 0, x: 30 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 * i, duration: 0.3 },
  }),
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, loading } = useAuth();

  /* ── Scroll listener ── */
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // check initial state
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  /* ── Lock body scroll when mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      id="navbar"
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled
          ? "bg-[hsl(220,15%,8%)]/95 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8"
        aria-label="Navegación principal"
      >
        {/* ── Logo ── */}
        <Link
          href="/#inicio"
          className="group"
          onClick={closeMobile}
        >
          <motion.img 
            src="/images/logo.png" 
            alt="Guapísima Logo" 
            className="h-10 w-auto object-contain drop-shadow-[0_0_15px_rgba(196,144,122,0.2)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onError={(e) => {
              // Fallback to text if image is missing
              e.currentTarget.style.display = 'none';
              const textFallback = document.getElementById('navbar-text-fallback');
              if (textFallback) textFallback.style.display = 'flex';
            }}
          />
          {/* Fallback in case the user hasn't uploaded the image yet */}
          <div id="navbar-text-fallback" className="hidden flex-col leading-none">
            <span className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-wide text-[hsl(15,45%,65%)] transition-colors group-hover:text-[hsl(15,50%,72%)]">
              Guapísima
            </span>
            <span className="mt-0.5 font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.25em] text-[hsl(220,8%,55%)]">
              Estudio de Belleza
            </span>
          </div>
        </Link>

        {/* ── Desktop links ── */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                id={`nav-${link.label.toLowerCase()}`}
                href={link.href}
                className={cn(
                  "relative font-[family-name:var(--font-body)] text-sm font-medium tracking-wide text-[hsl(30,15%,92%)]/80 transition-colors duration-300",
                  "hover:text-[hsl(15,45%,65%)]",
                  /* underline slide-in */
                  "after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[hsl(15,45%,65%)] after:transition-all after:duration-300",
                  "hover:after:w-full"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}

          {/* Login / Profile */}
          {!loading && (
            <li>
              <Link
                href={user ? "/perfil" : "/login"}
                className={cn(
                  "font-[family-name:var(--font-body)] text-sm font-medium tracking-wide text-[hsl(30,15%,92%)]/80 transition-colors duration-300 hover:text-[hsl(15,45%,65%)]"
                )}
              >
                {user ? "Mi Perfil" : "Ingresar"}
              </Link>
            </li>
          )}

          {/* CTA */}
          <li>
            <Link
              id="nav-reservar"
              href={CTA_LINK.href}
              className={cn(
                "inline-block rounded-full border border-[hsl(15,45%,65%)] px-6 py-2",
                "font-[family-name:var(--font-body)] text-sm font-semibold tracking-wide text-[hsl(15,45%,65%)]",
                "transition-all duration-300",
                "hover:bg-[hsl(15,45%,65%)] hover:text-[hsl(220,15%,8%)] hover:shadow-lg hover:shadow-[hsl(15,45%,65%)]/20"
              )}
            >
              {CTA_LINK.label}
            </Link>
          </li>
        </ul>

        {/* ── Mobile hamburger toggle ── */}
        <button
          id="navbar-mobile-toggle"
          type="button"
          className="relative z-50 flex items-center justify-center rounded-lg p-2 md:hidden"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <HamburgerIcon isOpen={mobileOpen} />
        </button>
      </nav>

      {/* ── Mobile slide-in panel ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay / backdrop */}
            <motion.div
              key="mobile-overlay"
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={closeMobile}
              aria-hidden
            />

            {/* Panel */}
            <motion.aside
              key="mobile-panel"
              className="fixed inset-y-0 right-0 z-40 flex w-4/5 max-w-sm flex-col bg-[hsl(220,15%,8%)]/98 px-8 pb-10 pt-28 shadow-2xl backdrop-blur-2xl md:hidden"
              variants={panelVariants}
              initial="closed"
              animate="open"
              exit="exit"
            >
              {/* Decorative rose gold line */}
              <div className="absolute left-8 right-8 top-20 h-px bg-gradient-to-r from-transparent via-[hsl(15,45%,65%)]/40 to-transparent" />

              <ul className="flex flex-col gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    custom={i}
                    variants={linkItemVariants}
                    initial="closed"
                    animate="open"
                  >
                    <a
                      id={`mobile-nav-${link.label.toLowerCase()}`}
                      href={link.href}
                      onClick={closeMobile}
                      className="font-[family-name:var(--font-body)] text-lg font-medium text-[hsl(30,15%,92%)]/90 transition-colors duration-300 hover:text-[hsl(15,45%,65%)]"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}

                {/* Login / Profile */}
                {!loading && (
                  <motion.li
                    custom={NAV_LINKS.length}
                    variants={linkItemVariants}
                    initial="closed"
                    animate="open"
                  >
                    <a
                      href={user ? "/perfil" : "/login"}
                      onClick={closeMobile}
                      className="font-[family-name:var(--font-body)] text-lg font-medium text-[hsl(15,45%,65%)] transition-colors duration-300"
                    >
                      {user ? "Mi Perfil" : "Ingresar"}
                    </a>
                  </motion.li>
                )}

                {/* CTA */}
                <motion.li
                  custom={NAV_LINKS.length + 1}
                  variants={linkItemVariants}
                  initial="closed"
                  animate="open"
                  className="mt-4"
                >
                  <Link
                    id="mobile-nav-reservar"
                    href={CTA_LINK.href}
                    onClick={closeMobile}
                    className={cn(
                      "inline-block w-full rounded-full border border-[hsl(15,45%,65%)] px-6 py-3 text-center",
                      "font-[family-name:var(--font-body)] text-base font-semibold tracking-wide text-[hsl(15,45%,65%)]",
                      "transition-all duration-300",
                      "hover:bg-[hsl(15,45%,65%)] hover:text-[hsl(220,15%,8%)]"
                    )}
                  >
                    {CTA_LINK.label}
                  </Link>
                </motion.li>
              </ul>

              {/* Bottom info */}
              <p className="mt-auto font-[family-name:var(--font-accent)] text-xs tracking-widest text-[hsl(220,8%,55%)]">
                Estudio de Belleza
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
