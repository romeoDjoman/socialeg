import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Socialeg — Droit social ivoirien",
  description: "Plateforme de référence pour le droit social, les textes officiels, les analyses et les calculs RH en Côte d'Ivoire.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr" className="light saans_b059c986-module__E1w5sW__variable">
      <body className="text-text-primary">{children}</body>
    </html>
  );
}
