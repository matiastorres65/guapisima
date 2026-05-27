"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function FalloPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen items-center justify-center bg-[hsl(220,15%,8%)] px-6 pt-32 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md rounded-3xl bg-white/5 p-10 backdrop-blur-xl border border-red-500/30 shadow-[0_0_40px_rgba(239,68,68,0.1)]"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/20 text-red-400">
            <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold text-[hsl(30,15%,92%)]">
            Pago Incompleto
          </h1>
          <p className="mb-8 font-[family-name:var(--font-body)] text-[hsl(30,15%,92%/0.7)]">
            Hubo un problema al procesar tu abono o cancelaste la operación. Tu hora no ha sido reservada.
          </p>
          <div className="flex flex-col gap-3">
            <Link href="/reservar">
              <Button>Intentar Nuevamente</Button>
            </Link>
            <Link 
              href="/"
              className="mt-2 text-sm font-medium text-[hsl(15,45%,65%)] hover:underline"
            >
              Volver al inicio
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
