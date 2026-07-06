import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "MAISON NOIR — Artisan Coffee Roasters",
  description: "Single-origin coffee, slow-roasted in small batches. Experience the ritual of perfectly crafted coffee, from bean to cup.",
  keywords: ["specialty coffee", "artisan roasters", "single origin", "coffee subscription", "MAISON NOIR"],
  authors: [{ name: "MAISON NOIR" }],
  openGraph: {
    title: "MAISON NOIR — Artisan Coffee Roasters",
    description: "Single-origin coffee, slow-roasted in small batches.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
