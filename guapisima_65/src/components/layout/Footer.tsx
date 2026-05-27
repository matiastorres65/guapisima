"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ─────────────────────── SVG icons ─────────────────────── */

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function EmailIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

/* ─────────────────────── Data ─────────────────────── */

const SERVICES = [
  { label: "Extensión Clásica", href: "#servicios" },
  { label: "Lifting de Pestañas", href: "#servicios" },
  { label: "Diseño de Cejas", href: "#servicios" },
  { label: "Tratamientos Integrales", href: "#servicios" },
];

const HOURS = [
  { day: "Lunes a Viernes", time: "9:00 – 19:00" },
  { day: "Sábados", time: "9:00 – 14:00" },
  { day: "Domingos", time: "Cerrado" },
];

const CONTACT = [
  {
    icon: WhatsAppIcon,
    label: "+56 9 5682 2706",
    href: "https://wa.me/56956822706",
    id: "footer-whatsapp",
  },
  {
    icon: InstagramIcon,
    label: "@guapisima_lash",
    href: "https://instagram.com/guapisima_lash",
    id: "footer-instagram",
  },
  {
    icon: EmailIcon,
    label: "info@guapisima.cl",
    href: "mailto:info@guapisima.cl",
    id: "footer-email",
  },
];

const SOCIALS = [
  {
    icon: WhatsAppIcon,
    href: "https://wa.me/56956822706",
    label: "WhatsApp",
    id: "social-whatsapp",
  },
  {
    icon: InstagramIcon,
    href: "https://instagram.com/guapisima_lash",
    label: "Instagram",
    id: "social-instagram",
  },
];

/* ─────────────────────── Animated link wrapper ─────────────────────── */

function FooterLink({
  href,
  children,
  id,
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
  external?: boolean;
}) {
  const baseClasses = cn(
    "inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-sm text-[hsl(30,15%,92%)]/60 transition-colors duration-300 hover:text-[hsl(15,45%,65%)]",
    className
  );

  if (external) {
    return (
      <motion.a
        id={id}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.a
      id={id}
      href={href}
      className={baseClasses}
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.a>
  );
}

/* ─────────────────────── Column heading ─────────────────────── */

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-6 font-[family-name:var(--font-display)] text-base font-semibold tracking-wide text-[hsl(30,15%,92%)]">
      {children}
    </h3>
  );
}

/* ─────────────────────── Footer ─────────────────────── */

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-[hsl(220,14%,10%)]"
      aria-label="Pie de página"
    >
      {/* Rose‑gold decorative top line */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[hsl(15,45%,65%)]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 lg:px-8">
        {/* ── Grid ── */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/#inicio" className="group inline-block">
              <motion.img 
                src="/images/logo.png" 
                alt="Guapísima Logo" 
                className="h-12 w-auto object-contain drop-shadow-[0_0_15px_rgba(196,144,122,0.1)]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const textFallback = document.getElementById('footer-text-fallback');
                  if (textFallback) textFallback.style.display = 'block';
                }}
              />
              <div id="footer-text-fallback" className="hidden">
                <span className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-wide text-[hsl(15,45%,65%)] transition-colors group-hover:text-[hsl(15,50%,72%)]">
                  Guapísima
                </span>
                <p className="mt-1 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.25em] text-[hsl(15,45%,65%)]/70">
                  Resaltamos tu belleza natural
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-xs font-[family-name:var(--font-body)] text-sm leading-relaxed text-[hsl(30,15%,92%)]/50">
              En Guapísima nos dedicamos a realzar tu mirada con técnicas
              profesionales de extensiones de pestañas, lifting y diseño de
              cejas. Cada servicio es una experiencia de lujo personalizada.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex gap-4">
              {SOCIALS.map((social) => (
                <motion.a
                  key={social.id}
                  id={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(30,15%,92%)]/10 text-[hsl(30,15%,92%)]/50 transition-colors duration-300 hover:border-[hsl(15,45%,65%)] hover:text-[hsl(15,45%,65%)]"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2 — Servicios */}
          <div>
            <ColumnHeading>Servicios</ColumnHeading>
            <ul className="flex flex-col gap-3">
              {SERVICES.map((service) => (
                <li key={service.label}>
                  <FooterLink
                    id={`footer-service-${service.label.toLowerCase().replace(/\s+/g, "-")}`}
                    href={service.href}
                  >
                    {service.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Horarios */}
          <div>
            <ColumnHeading>Horarios</ColumnHeading>
            <ul className="flex flex-col gap-3">
              {HOURS.map((item) => (
                <li
                  key={item.day}
                  className="font-[family-name:var(--font-body)] text-sm text-[hsl(30,15%,92%)]/60"
                >
                  <span className="font-medium text-[hsl(30,15%,92%)]/80">
                    {item.day}
                  </span>
                  <br />
                  <span
                    className={cn(
                      item.time === "Cerrado" && "text-[hsl(15,45%,65%)]/70"
                    )}
                  >
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contacto */}
          <div>
            <ColumnHeading>Contacto</ColumnHeading>
            <ul className="flex flex-col gap-4">
              {CONTACT.map((item) => (
                <li key={item.id}>
                  <FooterLink id={item.id} href={item.href} external>
                    <item.icon className="shrink-0" />
                    {item.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-16 flex flex-col items-center gap-4 border-t border-[hsl(30,15%,92%)]/5 pt-8 sm:flex-row sm:justify-between">
          <p className="font-[family-name:var(--font-body)] text-xs tracking-wide text-[hsl(220,8%,55%)]">
            © {new Date().getFullYear()} Guapísima Estudio de Belleza. Todos los
            derechos reservados.
          </p>

          <div className="flex gap-6">
            <FooterLink
              id="footer-privacy"
              href="/privacidad"
              className="text-xs"
            >
              Política de Privacidad
            </FooterLink>
            <FooterLink
              id="footer-terms"
              href="/terminos"
              className="text-xs"
            >
              Términos y Condiciones
            </FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
