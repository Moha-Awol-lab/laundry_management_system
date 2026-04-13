import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/layout/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Ayermeda | Premium Laundry Delivery System",
  description: "Schedule your laundry pickup today and let our professionals handle the rest. Fast, reliable, and premium care for your garments.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} antialiased selection:bg-slate-900 selection:text-white transition-colors`}>
        <PageTransition>
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
