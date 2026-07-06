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
  title: "MAISON NOIR — Roaster Kopi Artisan",
  description: "Kopi single-origin, disangrai perlahan dalam batch kecil. Rasakan ritual kopi yang diracik sempurna, dari biji hingga cangkir.",
  keywords: ["kopi spesialti", "roaster artisan", "single origin", "langganan kopi", "MAISON NOIR"],
  authors: [{ name: "MAISON NOIR" }],
  openGraph: {
    title: "MAISON NOIR — Roaster Kopi Artisan",
    description: "Kopi single-origin, disangrai perlahan dalam batch kecil.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
