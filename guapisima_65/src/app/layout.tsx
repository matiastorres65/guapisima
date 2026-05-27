import type { Metadata } from "next";
import { Playfair_Display, Outfit, Cormorant_Garamond } from "next/font/google";
import { AuthProvider } from "@/lib/firebase/auth";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Guapísima | Estudio de Belleza — Pestañas & Miradas",
  description:
    "Centro de estética premium especializado en extensiones de pestañas, lifting, diseño de cejas y tratamientos integrales de belleza. Reserva tu cita online y resalta tu belleza natural.",
  keywords: [
    "extensiones de pestañas",
    "lifting de pestañas",
    "diseño de cejas",
    "centro de estética",
    "belleza",
    "Guapísima",
  ],
  openGraph: {
    title: "Guapísima | Estudio de Belleza",
    description: "Resaltamos tu belleza natural. Reserva tu cita online.",
    type: "website",
    locale: "es_CL",
    siteName: "Guapísima Estudio de Belleza",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${outfit.variable} ${cormorant.variable}`}
    >
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
