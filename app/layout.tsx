import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KyFi Creative — Photo & Video Production",
  description:
    "A two-person production team creating elevated photo and video content for hospitality, tourism, and luxury brands.",
  openGraph: {
    title: "KyFi Creative",
    description:
      "Elevated photo and video production for hospitality, tourism, and luxury brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-cream text-espresso font-sans antialiased">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
