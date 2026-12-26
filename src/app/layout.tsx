import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
 title: { default: "Arriendos Pereira | Casas y apartamentos en arriendo", template: "%s | Arriendos Pereira" },
 description: "Encuentra apartamentos, casas, habitaciones y apartaestudios en arriendo en Pereira y Dosquebradas. Publica tu inmueble y conecta con interesados.",
 keywords: ["arriendos en Pereira", "apartamentos en arriendo Pereira", "casas en arriendo Pereira", "arriendos Dosquebradas", "habitaciones en Pereira"],
 openGraph: { title: "Arriendos Pereira", description: "Encuentra tu próximo lugar para vivir.", type: "website", locale: "es_CO" }, robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="es-CO"><body>{children}</body></html>; }
