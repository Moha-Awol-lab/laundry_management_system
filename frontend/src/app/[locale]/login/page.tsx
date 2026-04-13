"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";
import AyermedaLogo from "@/components/ui/Logo";
import { useTranslations } from "next-intl";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const t = useTranslations("Login");
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [role, setRole] = useState<"customer" | "admin" | "driver">("customer");
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email: formData.email,
        password: formData.password
      });

      const { user, token } = response.data;
      
      // Basic check if roles match (in a real app, backend should handle this or we just handle it here)
      if (user.role !== role) {
        setError(`This account is registered as a ${user.role}. Please select the correct portal.`);
        setLoading(false);
        return;
      }

      setAuth(user, token);
      
      const redirectPath = role === "admin" ? "/admin" : role === "driver" ? "/driver" : "/dashboard";
      router.push(`/${response.config.url?.split('/')[3] || 'en'}${redirectPath}`);
    } catch (err: any) {
      setError(err.response?.data?.error || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4 relative overflow-hidden">
      
      {/* Background decorations matching the soft pastel theme */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#dce5ed]/50 via-background to-[#f4ebe1]/50 pointer-events-none" />
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#b8c9d8]/30 rounded-full blur-[100px] pointer-events-none" />
      
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-foreground/70 hover:text-slate-900 transition-colors z-10 font-medium">
        <ArrowLeft className="w-5 h-5" />
        <span>{t("backHome")}</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl p-8 border border-slate-100 shadow-xl relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-slate-100 p-3 rounded-2xl mb-4">
            <AyermedaLogo className="w-8 h-8 text-slate-800" />
          </div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900">{t("title")}</h1>
          <p className="text-slate-500 text-center mt-2">{t("subtitle")}</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 text-center">
            {error}
          </div>
        )}

        {/* Role Selector */}
        <div className="flex p-1 bg-slate-100 rounded-lg mb-8">
          {["customer", "driver", "admin"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r as any)}
              className={`flex-1 py-2 text-sm font-bold rounded-md transition-all capitalize ${
                role === r 
                  ? "bg-white shadow text-slate-900" 
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700">{t("email")}</label>
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="you@example.com" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-800 focus:border-slate-800 outline-none transition-all"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-bold text-slate-700">{t("password")}</label>
              <Link href="#" className="text-sm text-slate-500 hover:text-slate-900 transition-colors uppercase font-bold text-[10px] tracking-wider">{t("forgot")}</Link>
            </div>
            <input 
              type="password" 
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="••••••••" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-800 focus:border-slate-800 outline-none transition-all"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold mt-4 hover:bg-black shadow-lg shadow-black/10 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
            {t("submit")}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-8 font-medium">
          {t("registerText")}? <Link href="/register" className="text-slate-900 font-bold hover:underline">Create one</Link>
        </p>
      </motion.div>
    </div>
  );
}
