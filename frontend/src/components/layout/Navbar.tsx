"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AyermedaLogo from "@/components/ui/Logo";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 transition-all duration-500">
      <div className="bg-white/80 backdrop-blur-2xl border border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-full px-4 py-2 flex items-center justify-between">
        
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center gap-3 pl-2">
          <div className="bg-slate-900 w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-black/10 transition-transform hover:scale-110 active:scale-95 border-2 border-white">
             <AyermedaLogo className="w-6 h-6 text-white" />
          </div>
          <span className="hidden sm:block text-xl font-extrabold font-heading text-slate-900 tracking-tight">Ayermeda</span>
        </Link>

        {/* Centered Navigation Links */}
        <div className="hidden md:flex items-center gap-2 p-1 bg-slate-50/50 rounded-full border border-slate-100/50">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name}
                href={link.href} 
                className={`text-sm font-bold transition-all px-6 py-2.5 rounded-full ${
                  isActive 
                    ? "bg-white text-sky-600 shadow-sm" 
                    : "text-slate-500 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden lg:block text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest px-4 py-2">
            Login
          </Link>
          <Link href="/book">
            <button className="bg-sky-400 text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-sky-500 shadow-lg shadow-sky-400/20 transition-all hover:scale-[1.05] active:scale-95">
              Book Time
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
