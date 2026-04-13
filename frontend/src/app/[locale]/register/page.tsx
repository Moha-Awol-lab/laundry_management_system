"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import AyermedaLogo from "@/components/ui/Logo";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function RegisterPage() {
  const t = useTranslations("Register");
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  
  const [role, setRole] = useState<"customer" | "driver" | "admin">("customer");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: role
      });

      const { user, token } = response.data;
      setAuth(user, token);
      
      // Redirect based on role
      const redirectPath = role === "admin" ? "/admin" : role === "driver" ? "/driver" : "/dashboard";
      router.push(`/${response.config.url?.split('/')[3] || 'en'}${redirectPath}`);
    } catch (err: any) {
      setError(err.response?.data?.error || "Registration failed. Please try again.");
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
        <span>Home</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-xl relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-slate-100 p-4 rounded-2xl mb-4">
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

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-bold mb-2 text-slate-700">{t("role")}</label>
            <div className="flex p-1 bg-slate-100 rounded-lg">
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
          </div>

          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700">{t("name")}</label>
            <input 
              type="text" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Abebe Kebede" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-800 focus:border-slate-800 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700">{t("email")}</label>
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="abebe@example.com" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-800 focus:border-slate-800 outline-none transition-all"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1 text-slate-700">{t("password")}</label>
              <input 
                type="password" 
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="••••••••" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-800 focus:border-slate-800 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1 text-slate-700">{t("confirm")}</label>
              <input 
                type="password" 
                required
                value={formData.confirm}
                onChange={(e) => setFormData({...formData, confirm: e.target.value})}
                placeholder="••••••••" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-800 focus:border-slate-800 outline-none transition-all"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold mt-6 hover:bg-black shadow-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
            {t("submit")}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-8 font-medium">
          <Link href="/login" className="hover:text-slate-900 transition-colors">
            {t("loginText")}
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
