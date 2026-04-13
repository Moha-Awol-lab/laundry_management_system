"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  BarChart3, Package, History, MapPin, 
  Settings, LogOut, LayoutDashboard, Truck, Users, Menu, X
} from "lucide-react";
import AyermedaLogo from "@/components/ui/Logo";
import { useAuthStore } from "@/store/authStore";
import { useState } from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: 'customer' | 'admin' | 'driver';
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const menuItems = {
    customer: [
      { name: "Overview", icon: <LayoutDashboard />, href: "/dashboard" },
      { name: "My Orders", icon: <Package />, href: "/dashboard" },
      { name: "History", icon: <History />, href: "#" },
      { name: "Addresses", icon: <MapPin />, href: "#" },
    ],
    admin: [
      { name: "Overview", icon: <LayoutDashboard />, href: "/admin" },
      { name: "Manage Drivers", icon: <Users />, href: "#" },
      { name: "Platform Stats", icon: <BarChart3 />, href: "#" },
    ],
    driver: [
      { name: "Active Deliveries", icon: <Truck />, href: "/driver" },
      { name: "Earnings", icon: <BarChart3 />, href: "#" },
    ]
  }[role];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-br from-[#dce5ed] to-[#b8c9d8] text-slate-900 border-r border-white/20 transition-transform lg:translate-x-0 lg:static lg:inset-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-full flex flex-col p-6">
          <Link href="/" className="flex items-center gap-3 mb-12 px-2">
            <div className="bg-slate-900 p-2 rounded-xl shadow-lg">
               <AyermedaLogo className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold font-heading tracking-tight text-slate-900">Ayermeda</span>
          </Link>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold transition-all ${
                  pathname === item.href 
                    ? 'bg-white/60 text-slate-900 shadow-xl shadow-black/5 scale-[1.02] backdrop-blur-md' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
                }`}
              >
                <span className="opacity-70 group-hover:opacity-100">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-slate-900/10 space-y-2">
            <button className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-white/30">
              <Settings className="opacity-70" />
              Settings
            </button>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold text-red-600 hover:bg-red-500/10"
            >
              <LogOut className="opacity-70" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-slate-100 h-20 flex items-center justify-between px-8 lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <AyermedaLogo className="w-6 h-6 text-slate-900" />
            <span className="font-heading font-extrabold text-xl">Ayermeda</span>
          </Link>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-900">
            {isSidebarOpen ? <X /> : <Menu />}
          </button>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-8 lg:p-12">
           <div className="max-w-6xl mx-auto">
             {children}
           </div>
        </main>
      </div>
    </div>
  );
}
