"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, Mail, Lock, User } from "lucide-react";
import AyermedaLogo from "@/components/ui/Logo";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    role: "customer" 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://localhost:5001/api/auth/register", formData);
      setAuth(res.data.user, res.data.token);
      
      const role = res.data.user.role;
      if (role === 'admin') router.push("/admin");
      else if (role === 'driver') router.push("/driver");
      else router.push("/dashboard");

    } catch (err: any) {
      setError(err.response?.data?.error || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f4ebe1]">
      {/* Left Decoration Panel */}
      <div className="hidden md:flex flex-1 bg-gradient-to-br from-[#dce5ed] to-[#b8c9d8] relative p-12 items-center justify-center">
         <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative z-10 text-center"
         >
           <div className="w-24 h-24 bg-slate-900 rounded-[32px] shadow-2xl flex items-center justify-center mx-auto mb-8 border-4 border-white/20">
              <AyermedaLogo className="w-12 h-12 text-white" />
           </div>
           <h1 className="text-5xl font-extrabold font-heading text-slate-900 tracking-tight leading-none mb-4">Ayermeda</h1>
           <p className="text-slate-600 text-xl font-medium max-w-xs mx-auto">Join the system that treats your clothes with respect.</p>
         </motion.div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col justify-center py-12 px-6 lg:px-24">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Link href="/" className="md:hidden flex justify-center mb-6">
            <div className="bg-slate-900 p-3 rounded-2xl shadow-xl">
              <AyermedaLogo className="w-8 h-8 text-white" />
            </div>
          </Link>
          <h2 className="text-left text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Create Account
          </h2>
          <p className="mt-2 text-left text-slate-500">
            Join Ayermeda today and make your life easier.
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-10 px-8 shadow-2xl shadow-black/5 rounded-[40px] border border-slate-100">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">I am a:</label>
                <div className="grid grid-cols-2 gap-3">
                  {['customer', 'driver'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setFormData({ ...formData, role: r })}
                      className={`py-3 px-4 rounded-2xl text-sm font-bold border-2 transition-all capitalize ${
                        formData.role === r 
                        ? 'bg-slate-900 border-slate-900 text-white shadow-lg' 
                        : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="block w-full pl-11 pr-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 focus:ring-2 focus:ring-slate-900 focus:bg-white outline-none transition-all font-medium text-slate-900"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="block w-full pl-11 pr-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 focus:ring-2 focus:ring-slate-900 focus:bg-white outline-none transition-all font-medium text-slate-900"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="block w-full pl-11 pr-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 focus:ring-2 focus:ring-slate-900 focus:bg-white outline-none transition-all font-medium text-slate-900"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-xl shadow-black/10 text-lg font-extrabold text-white bg-slate-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all hover:scale-[1.02] disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Sign Up"}
              </button>
            </form>

            <div className="mt-8 text-center pt-8 border-t border-slate-50">
              <Link href="/login" className="text-sm font-bold text-slate-400 hover:text-slate-900">
                Already have an account? <span className="text-slate-900 underline underline-offset-4">Login here.</span>
              </Link>
            </div>
          </div>

          <Link href="/" className="mt-8 flex items-center justify-center gap-2 text-slate-400 hover:text-slate-900 font-bold transition-all">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
