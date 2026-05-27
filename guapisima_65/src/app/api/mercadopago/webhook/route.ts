import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { adminDb } from "@/lib/firebase/admin";

// Reemplaza esto en producción con tu Access Token real de MercadoPago (vía variables de entorno)
const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN || 'TEST-dummy-token' });

export async function POST(req: Request) {
  try {
    const url = new URL(req.url);
    const topic = url.searchParams.get("topic") || url.searchParams.get("type");
    const id = url.searchParams.get("data.id") || url.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "No ID provided" }, { status: 400 });
    }

    // Solo nos interesan los eventos de pago
    if (topic === "payment") {
      const payment = new Payment(client);
      const paymentInfo = await payment.get({ id });

      const externalReference = paymentInfo.external_reference; // Éste es nuestro appointmentId
      const status = paymentInfo.status; // 'approved', 'pending', 'rejected', etc.

      if (externalReference && status === "approved") {
        // Actualizar el documento en Firestore
        await adminDb.collection("appointments").doc(externalReference).update({
          status: "confirmed",
          paymentId: paymentInfo.id,
          paymentStatus: status,
          updatedAt: new Date().toISOString()
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: "Webhook Error" }, { status: 500 });
  }
}
