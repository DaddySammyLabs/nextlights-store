import type { Metadata } from "next";

import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import Providers from "./providers";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileNavigation from "@/components/layout/MobileNavigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: {
    default: "Violet — Marketplace",
    template: "%s | Violet",
  },

  description: "Современный marketplace. Всё необходимое в одном месте.",

  applicationName: "Violet",

  keywords: ["marketplace", "shopping", "online store", "интернет-магазин"],

  openGraph: {
    title: "Violet — Marketplace",
    description: "Всё, что нужно — в одном месте",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />

            <div className="flex-1">{children}</div>

            <Footer />

            <MobileNavigation />
          </div>
        </Providers>
      </body>
    </html>
  );
}
