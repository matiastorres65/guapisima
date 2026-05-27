"use client";

import { motion } from "framer-motion";
import { useAuth } from "@/lib/firebase/auth";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

export default function PerfilPage() {
  const { user, loading, points, signOut } = useAuth();
  const router = useRouter();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loadingAppts, setLoadingAppts] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    async function fetchAppointments() {
      if (!user?.email) return;
      try {
        const q = query(
          collection(db, "appointments"),
          where("userEmail", "==", user.email),
          orderBy("date", "desc")
        );
        const querySnapshot = await getDocs(q);
        const apps: any[] = [];
        querySnapshot.forEach((doc) => {
          apps.push({ id: doc.id, ...doc.data() });
        });
        setAppointments(apps);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      } finally {
        setLoadingAppts(false);
      }
    }

    if (user) {
      fetchAppointments();
    }
  }, [user]);

  if (loading || !user) {
    return <div className="min-h-screen bg-[hsl(220,15%,8%)]" />;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[hsl(220,15%,8%)] px-6 pt-32 pb-24">
        <div className="mx-auto max-w-4xl">
          <header className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-6">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || "Perfil"} className="h-20 w-20 rounded-full border-2 border-[hsl(15,45%,65%)] object-cover shadow-lg" />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[hsl(15,45%,65%/0.2)] text-2xl font-bold text-[hsl(15,45%,65%)]">
                  {user.displayName?.charAt(0) || user.email?.charAt(0) || "U"}
                </div>
              )}
              <div>
                <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[hsl(30,15%,92%)]">
                  ¡Hola, {user.displayName?.split(" ")[0] || "Guapísima"}!
                </h1>
                <p className="font-[family-name:var(--font-body)] text-sm text-[hsl(30,15%,92%/0.7)]">
                  {user.email}
                </p>
              </div>
            </div>
            <Button variant="secondary" onClick={signOut}>Cerrar Sesión</Button>
          </header>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Points Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-1 rounded-3xl bg-white/5 p-8 backdrop-blur-xl border border-[hsl(15,45%,65%/0.3)] shadow-[0_0_30px_rgba(196,144,122,0.1)] flex flex-col items-center text-center justify-center"
            >
              <h2 className="mb-2 font-[family-name:var(--font-display)] text-xl font-bold text-[hsl(30,15%,92%)]">Tus Puntos</h2>
              <div className="text-5xl font-bold text-[hsl(15,45%,65%)] mb-2">{points}</div>
              <p className="text-sm text-[hsl(30,15%,92%/0.7)]">
                Acumula puntos con cada servicio y canjéalos por descuentos.
              </p>
              <Link href="/reservar">
                <Button className="mt-6 w-full" variant="ghost">Reservar Nueva Cita</Button>
              </Link>
            </motion.div>

            {/* History List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="col-span-1 md:col-span-2 rounded-3xl bg-white/5 p-8 backdrop-blur-xl border border-[hsl(15,45%,65%/0.1)] shadow-xl"
            >
              <h2 className="mb-6 font-[family-name:var(--font-display)] text-2xl font-bold text-[hsl(30,15%,92%)]">
                Tus Reservas
              </h2>
              {loadingAppts ? (
                <p className="text-[hsl(30,15%,92%/0.7)]">Cargando reservas...</p>
              ) : appointments.length > 0 ? (
                <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {appointments.map((app) => (
                    <div key={app.id} className="flex flex-col md:flex-row justify-between items-start md:items-center rounded-2xl bg-black/20 p-5 border border-white/5">
                      <div>
                        <h3 className="font-bold text-[hsl(30,15%,92%)]">{app.serviceName}</h3>
                        <p className="text-sm text-[hsl(30,15%,92%/0.7)] mt-1">
                          {app.date} a las {app.time}
                        </p>
                      </div>
                      <div className="mt-3 md:mt-0">
                        <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          app.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : 
                          app.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {app.status === 'confirmed' ? 'Confirmada' : app.status === 'pending' ? 'Pendiente' : 'Cancelada'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="mb-4 text-[hsl(30,15%,92%/0.7)]">Aún no tienes reservas.</p>
                  <Link href="/reservar">
                    <Button>Agendar mi primera cita</Button>
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
