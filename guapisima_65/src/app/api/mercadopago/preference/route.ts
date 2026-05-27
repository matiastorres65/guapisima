import { NextResponse } from "next/server";
import { MercadoPagoConfig, Preference } from "mercadopago";
import { adminDb } from "@/lib/firebase/admin";
import { format } from "date-fns";

// Reemplaza esto en producción con tu Access Token real de MercadoPago (vía variables de entorno)
// process.env.MP_ACCESS_TOKEN
const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN || 'TEST-dummy-token' });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { date, time, serviceName, price, depositAmount, userName, userEmail } = body;

    if (!date || !time) {
      return NextResponse.json({ error: "Faltan datos de la reserva" }, { status: 400 });
    }

    // 1. Bloquear temporalmente la hora en Firestore
    const appointmentId = `${format(new Date(date), "yyyy-MM-dd")}_${time.replace(':', '')}`;
    const appointmentRef = adminDb.collection('appointments').doc(appointmentId);
    
    // Transacción para asegurar que la hora no esté tomada
    await adminDb.runTransaction(async (transaction) => {
      const doc = await transaction.get(appointmentRef);
      if (doc.exists && doc.data()?.status === "confirmed") {
        throw new Error("Esta hora ya ha sido reservada por otro cliente.");
      }
      
      transaction.set(appointmentRef, {
        date: format(new Date(date), "yyyy-MM-dd"),
        time,
        serviceName,
        totalPrice: price,
        depositAmount,
        userName: userName || "Guest",
        userEmail: userEmail || "",
        status: "pending", // Pendiente de pago
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString() // Expira en 15 minutos
      });
    });

    // 2. Crear Preferencia en MercadoPago
    const preference = new Preference(client);
    
    // Configurar la URL de tu sitio web (localhost para dev, dominio real para prod)
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    const result = await preference.create({
      body: {
        items: [
          {
            id: appointmentId,
            title: `Abono Reserva: ${serviceName}`,
            quantity: 1,
            unit_price: depositAmount,
            currency_id: "CLP",
          }
        ],
        payer: {
          name: userName,
          email: userEmail,
        },
        back_urls: {
          success: `${baseUrl}/reservar/exito?appointment_id=${appointmentId}`,
          failure: `${baseUrl}/reservar/fallo`,
          pending: `${baseUrl}/reservar/fallo`,
        },
        auto_return: "approved",
        external_reference: appointmentId,
      }
    });

    // 3. Devolver el ID de preferencia al frontend
    return NextResponse.json({ 
      preferenceId: result.id, 
      initPoint: result.init_point 
    });

  } catch (error: any) {
    console.error("Error al generar preferencia:", error);
    return NextResponse.json({ error: error.message || "Error interno del servidor" }, { status: 500 });
  }
}
