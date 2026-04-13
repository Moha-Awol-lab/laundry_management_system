"use client";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import HowItWorks from "@/components/landing/HowItWorks";
import AyermedaLogo from "@/components/ui/Logo";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <HowItWorks />
      </main>
      <footer className="bg-slate-900 py-12 text-slate-400 text-center">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-4 text-white">
            <AyermedaLogo className="w-8 h-8" />
            <p className="font-heading font-bold text-2xl">Ayermeda</p>
          </div>
          <p className="mb-6 max-w-sm mx-auto">The premium laundry management system designed to care for your garments with the utmost precision.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <p className="mt-12 text-xs opacity-50">&copy; {new Date().getFullYear()} Ayermeda Laundry. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
