"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Button } from "@/components/ui/Button";

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="currentColor"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function EmailIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="M22 7l-10 6L2 7" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact data                                                       */
/* ------------------------------------------------------------------ */

const contactItems = [
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: "+56 9 5682 2706",
    href: "https://wa.me/56956822706",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "@guapisima_lash",
    href: "https://instagram.com/guapisima_lash",
  },
  {
    icon: EmailIcon,
    label: "Email",
    value: "info@guapisima.cl",
    href: "mailto:info@guapisima.cl",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const formVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: 0.3 },
  },
};

/* ------------------------------------------------------------------ */
/*  Shared input classes                                               */
/* ------------------------------------------------------------------ */

const inputClasses = cn(
  "w-full rounded-xl px-4 py-3",
  "bg-white/5 backdrop-blur-sm",
  "border border-white/10",
  "text-sm text-[hsl(30,15%,92%)] placeholder:text-[hsl(30,15%,92%/0.35)]",
  "font-[family-name:var(--font-body)]",
  "outline-none transition-colors duration-300",
  "focus:border-[hsl(15,45%,65%/0.5)] focus:ring-1 focus:ring-[hsl(15,45%,65%/0.25)]",
);

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function ContactSection() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[hsl(220,15%,8%)] py-24 md:py-32"
    >
      {/* background accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[hsl(15,45%,65%/0.03)] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* ---- Left column: info ---- */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col"
          >
            <motion.h2
              variants={itemVariants}
              className={cn(
                "text-3xl font-bold leading-tight md:text-4xl lg:text-5xl",
                "text-[hsl(30,15%,92%)] font-[family-name:var(--font-display)]",
              )}
            >
              ¿Lista Para Brillar?
            </motion.h2>

            <motion.div variants={itemVariants}>
              <GoldDivider className="my-6 max-w-xs" />
            </motion.div>

            {/* contact links */}
            <div className="flex flex-col gap-5">
              {contactItems.map((item) => (
                <motion.a
                  key={item.label}
                  variants={itemVariants}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`contact-${item.label.toLowerCase()}`}
                  className={cn(
                    "group flex items-center gap-4",
                    "text-[hsl(30,15%,92%/0.7)] transition-colors duration-300",
                    "hover:text-[hsl(15,45%,65%)]",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                      "border border-[hsl(15,45%,65%/0.2)] bg-[hsl(15,45%,65%/0.08)]",
                      "text-[hsl(15,45%,65%)] transition-colors duration-300",
                      "group-hover:bg-[hsl(15,45%,65%/0.15)]",
                    )}
                  >
                    <item.icon />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[hsl(30,15%,92%/0.4)] font-[family-name:var(--font-body)]">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium font-[family-name:var(--font-body)]">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}

              {/* hours */}
              <motion.div
                variants={itemVariants}
                className="flex items-start gap-4 text-[hsl(30,15%,92%/0.7)]"
              >
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    "border border-[hsl(15,45%,65%/0.2)] bg-[hsl(15,45%,65%/0.08)]",
                    "text-[hsl(15,45%,65%)]",
                  )}
                >
                  <ClockIcon />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[hsl(30,15%,92%/0.4)] font-[family-name:var(--font-body)]">
                    Horarios
                  </p>
                  <p className="text-sm font-medium font-[family-name:var(--font-body)]">
                    Lunes a Viernes 9:00–19:00
                  </p>
                  <p className="text-sm font-medium font-[family-name:var(--font-body)]">
                    Sábados 9:00–14:00
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ---- Right column: form ---- */}
          <motion.div
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <form
              id="contact-form"
              onSubmit={(e) => e.preventDefault()}
              className={cn(
                "flex flex-col gap-5 rounded-3xl p-8 md:p-10",
                "bg-white/5 backdrop-blur-xl",
                "border border-white/10",
              )}
            >
              {/* Nombre */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-nombre"
                  className="text-xs font-semibold uppercase tracking-wider text-[hsl(30,15%,92%/0.5)] font-[family-name:var(--font-body)]"
                >
                  Nombre
                </label>
                <input
                  id="contact-nombre"
                  type="text"
                  placeholder="Tu nombre"
                  autoComplete="name"
                  className={inputClasses}
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-semibold uppercase tracking-wider text-[hsl(30,15%,92%/0.5)] font-[family-name:var(--font-body)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="tu@email.com"
                  autoComplete="email"
                  className={inputClasses}
                />
              </div>

              {/* Mensaje */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-mensaje"
                  className="text-xs font-semibold uppercase tracking-wider text-[hsl(30,15%,92%/0.5)] font-[family-name:var(--font-body)]"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-mensaje"
                  rows={4}
                  placeholder="¿En qué podemos ayudarte?"
                  className={cn(inputClasses, "resize-none")}
                />
              </div>

              {/* Submit */}
              <Button
                id="btn-contact-submit"
                type="submit"
                size="lg"
                className="mt-2 w-full"
              >
                Enviar Mensaje
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
