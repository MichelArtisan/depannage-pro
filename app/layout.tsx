import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Tracker from "@/components/Tracker";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: "Dépannage Pro — Serrurier, Plombier, Électricien Paris & 92",
  description: "Intervention rapide 24h/24 7j/7 — Serrurier, Plombier, Électricien à Paris et dans les Hauts-de-Seine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col bg-gray-50`}>
        <Tracker />
        {children}
      </body>
    </html>
  );
}
