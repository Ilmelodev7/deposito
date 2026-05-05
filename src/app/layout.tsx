import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StudentTech | La tecnologia per lo studio intelligente",
    template: "%s | StudentTech"
  },
  description: "Recensioni, confronti e guide ai migliori laptop, tablet e app per studenti. Ottimizza il tuo studio con la giusta tecnologia.",
  keywords: ["laptop studenti", "tablet università", "migliori app studio", "tecnologia studenti", "recensioni tech"],
  authors: [{ name: "StudentTech Team" }],
  creator: "StudentTech",
  publisher: "StudentTech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://studenttech.it",
    siteName: "StudentTech",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "StudentTech - Tecnologia per Studenti",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StudentTech | Tecnologia per Studenti",
    description: "La tua guida alla tecnologia per lo studio.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-slate-50 text-slate-900`}
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
