import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://royal-cars-service.fr"),
  title:
    "Mansouri Royal Cars Service | Partenaire conciergerie hotels de luxe",
  description:
    "Service chauffeur premium pour hotels de luxe, conciergeries, villas privees et agences evenementielles sur la Cote d'Azur.",
  openGraph: {
    title: "Mansouri Royal Cars Service",
    description:
      "Partenaire discret des conciergeries pour transferts VIP, arrivees clients, evenements et demandes premium.",
    images: ["/images/royal-cars-hero.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="font-sans">{children}</body>
    </html>
  );
}
