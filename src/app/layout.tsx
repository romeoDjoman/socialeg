import type { Metadata } from "next";
import { Source_Serif_4, Source_Sans_3 } from "next/font/google";
import "@/styles/globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Socialeg — Le droit social ivoirien, accessible à tous",
  description: "Plateforme documentaire de référence du droit social de la République de Côte d'Ivoire. Codes, lois, règlements, conventions collectives et jurisprudence.",
  keywords: [
    "Droit social Côte d'Ivoire",
    "Code du travail ivoirien",
    "Code de prévoyance sociale",
    "CNPS",
    "CNAM",
    "Conventions collectives Abidjan",
    "Législation travail CI"
  ],
  authors: [{ name: "Socialeg" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${sourceSerif.variable} ${sourceSans.variable}`}>
      <body className="antialiased font-sans bg-ivory text-ink">
        {children}
      </body>
    </html>
  );
}
