"use client";

import { Suspense, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarView } from "@/components/booking/CalendarView";
import { TimeSlotPicker } from "@/components/booking/TimeSlotPicker";
import { useAvailability } from "@/hooks/useAvailability";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { cn, formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const SERVICES = [
  { id: "extension-clasica", name: "Extensión Clásica", price: 19990, deposit: 10000 },
  { id: "lifting", name: "Lifting de Pestañas", price: 25010, deposit: 10000 },
  { id: "cejas", name: "Diseño de Cejas", price: 19990, deposit: 10000 },
];

function ReservarContent() {
  const searchParams = useSearchParams();
  const defaultServiceId = searchParams.get("service");
  
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(defaultServiceId || SERVICES[0].id);
  const [loadingPayment, setLoadingPayment] = useState(false);
  
  const { takenSlots, loading } = useAvailability(selectedDate);
  
  const service = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  const handleNext = async () => {
    if (!selectedDate || !selectedTime) return;
    setLoadingPayment(true);
    try {
      const res = await fetch("/api/mercadopago/preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: selectedDate.toISOString(),
          time: selectedTime,
          serviceName: service.name,
          price: service.price,
          depositAmount: service.deposit,
          userName: "Client", // TODO: Get from form/auth
          userEmail: "client@email.com" // TODO: Get from form/auth
        })
      });

      const data = await res.json();
      if (data.initPoint) {
        window.location.href = data.initPoint; // Redirect to MercadoPago
      } else {
        alert(data.error || "Ocurrió un error al generar el pago.");
        setLoadingPayment(false);
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión al generar el pago.");
      setLoadingPayment(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[hsl(220,15%,8%)] pt-32 pb-24">
        {/* Background ambient light */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 flex items-center justify-center opacity-30"
        >
          <div className="h-[500px] w-[500px] rounded-full bg-[hsl(15,45%,65%)] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-[hsl(30,15%,92%)]"
            >
              Reserva tu Cita
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-[hsl(30,15%,92%/0.7)] font-[family-name:var(--font-body)]"
            >
              Servicio: <span className="font-semibold text-[hsl(15,45%,65%)]">{service.name}</span>
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-6 flex justify-center">
              <GoldDivider className="max-w-xs" />
            </motion.div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_1fr_350px]">
            
            {/* Left Column: Service & Calendar */}
            <div className="flex flex-col gap-6 h-full">
              
              {/* Service Selection */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "rounded-3xl p-6",
                  "bg-white/5 backdrop-blur-xl border border-[hsl(15,45%,65%/0.2)]",
                  "shadow-2xl shadow-black/50"
                )}
              >
                <h3 className="mb-4 font-[family-name:var(--font-display)] text-xl font-bold text-[hsl(30,15%,92%)]">
                  1. Selecciona el Servicio
                </h3>
                <div className="flex flex-col gap-3">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedServiceId(s.id)}
                      className={cn(
                        "flex justify-between items-center w-full rounded-xl border px-4 py-3 text-left transition-all",
                        selectedServiceId === s.id 
                          ? "border-[hsl(15,45%,65%)] bg-[hsl(15,45%,65%/0.1)] text-[hsl(15,45%,65%)]" 
                          : "border-white/10 hover:border-white/30 text-white"
                      )}
                    >
                      <span className="font-medium">{s.name}</span>
                      <span className="text-sm font-bold">{formatPrice(s.price)}</span>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Calendar view */}
              <div className="flex-1">
                <CalendarView 
                  selectedDate={selectedDate} 
                  onSelectDate={(date) => {
                    setSelectedDate(date);
                    setSelectedTime(undefined); // Reset time when date changes
                  }} 
                />
              </div>
            </div>

            {/* Step 2: Time */}
            <div>
              <AnimatePresence mode="popLayout">
                {selectedDate ? (
                  <TimeSlotPicker 
                    date={selectedDate} 
                    selectedTime={selectedTime} 
                    onSelectTime={setSelectedTime} 
                    takenSlots={takenSlots}
                  />
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-[hsl(30,15%,92%/0.2)] bg-white/5 p-8 text-center"
                  >
                    <p className="text-[hsl(30,15%,92%/0.5)] font-[family-name:var(--font-body)]">
                      Selecciona un día en el calendario para ver las horas disponibles.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 3: Summary */}
            <div>
              <AnimatePresence mode="popLayout">
                {selectedDate && selectedTime ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={cn(
                      "rounded-3xl p-6 md:p-8",
                      "bg-gradient-to-b from-[hsl(220,12%,12%)] to-[hsl(220,15%,8%)]",
                      "border border-[hsl(15,45%,65%/0.4)]",
                      "shadow-[0_0_30px_rgba(196,144,122,0.15)] flex flex-col h-full"
                    )}
                  >
                    <h3 className="mb-6 font-[family-name:var(--font-display)] text-2xl font-bold text-[hsl(15,45%,65%)]">
                      Resumen
                    </h3>
                    
                    <div className="flex-1 space-y-4 font-[family-name:var(--font-body)]">
                      <div className="border-b border-[hsl(30,15%,92%/0.1)] pb-4">
                        <p className="text-xs uppercase tracking-wider text-[hsl(30,15%,92%/0.5)] mb-1">Día</p>
                        <p className="text-lg font-medium text-[hsl(30,15%,92%)] capitalize">
                          {format(selectedDate, "EEEE d 'de' MMMM", { locale: es })}
                        </p>
                      </div>
                      <div className="border-b border-[hsl(30,15%,92%/0.1)] pb-4">
                        <p className="text-xs uppercase tracking-wider text-[hsl(30,15%,92%/0.5)] mb-1">Hora</p>
                        <p className="text-lg font-medium text-[hsl(30,15%,92%)]">{selectedTime}</p>
                      </div>
                      <div className="border-b border-[hsl(30,15%,92%/0.1)] pb-4">
                        <p className="text-xs uppercase tracking-wider text-[hsl(30,15%,92%/0.5)] mb-1">Servicio</p>
                        <p className="text-lg font-medium text-[hsl(30,15%,92%)]">{service.name}</p>
                        <p className="text-sm text-[hsl(30,15%,92%/0.6)] mt-1">Valor total: $19.990</p>
                      </div>
                      <div className="pt-2">
                        <p className="text-xs uppercase tracking-wider text-[hsl(15,45%,65%)] mb-1 font-semibold">Abono Requerido (No reembolsable)</p>
                        <p className="text-2xl font-bold text-[hsl(30,15%,92%)]">$10.000</p>
                      </div>
                    </div>

                    <Button 
                      className="mt-8 w-full shadow-lg shadow-[hsl(15,45%,65%)]/20" 
                      size="lg"
                      onClick={handleNext}
                      disabled={loadingPayment}
                    >
                      {loadingPayment ? "Generando pago..." : "Pagar Abono y Confirmar"}
                    </Button>
                    <p className="mt-4 text-center text-[10px] text-[hsl(30,15%,92%/0.4)]">
                      Pagos seguros procesados por MercadoPago
                    </p>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-[hsl(30,15%,92%/0.2)] bg-white/5 p-8 text-center"
                  >
                    <p className="text-[hsl(30,15%,92%/0.5)] font-[family-name:var(--font-body)]">
                      Completa la selección de fecha y hora para ver el resumen.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ReservarPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[hsl(220,15%,8%)]" />}>
      <ReservarContent />
    </Suspense>
  );
}
