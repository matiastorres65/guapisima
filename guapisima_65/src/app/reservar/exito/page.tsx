"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

function ExitoContent() {
  const searchParams = useSearchParams();
  const appointmentId = searchParams.get("appointment_id");
  const paymentId = searchParams.get("payment_id"); // Provided by MP

  const [status, setStatus] = useState("verifying");

  useEffect(() => {
    // Aquí podríamos hacer un polling a Firestore o a nuestra API para
    // asegurarnos de que el webhook procesó el pago, o simplemente
    // confiar en que si llegó acá con payment_id está OK por ahora.
    if (paymentId) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  }, [paymentId]);

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen items-center justify-center bg-[hsl(220,15%,8%)] px-6 pt-32 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md rounded-3xl bg-white/5 p-10 backdrop-blur-xl border border-[hsl(15,45%,65%/0.3)] shadow-[0_0_40px_rgba(196,144,122,0.15)]"
        >
          {status === "success" ? (
            <>
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[hsl(15,45%,65%/0.2)] text-[hsl(15,45%,65%)]">
                <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold text-[hsl(30,15%,92%)]">
                ¡Reserva Confirmada!
              </h1>
              <p className="mb-8 font-[family-name:var(--font-body)] text-[hsl(30,15%,92%/0.7)]">
                Tu abono ha sido procesado con éxito. Te hemos enviado un correo con los detalles de tu cita. ¡Te esperamos en Guapísima!
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/">
                  <Button>Volver al Inicio</Button>
                </Link>
              </div>
            </>
          ) : (
            <>
              <h1 className="mb-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[hsl(30,15%,92%)]">
                Verificando pago...
              </h1>
              <p className="mb-8 font-[family-name:var(--font-body)] text-[hsl(30,15%,92%/0.7)]">
                Por favor, no cierres esta ventana.
              </p>
            </>
          )}
        </motion.div>
      </main>
      <Footer />
    </>
  );
}

export default function ExitoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[hsl(220,15%,8%)]" />}>
      <ExitoContent />
    </Suspense>
  );
}
