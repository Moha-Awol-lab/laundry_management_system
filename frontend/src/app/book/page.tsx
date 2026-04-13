"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, ArrowRight, Check, MapPin, Calendar, 
  Shirt, Wind, Sparkles, Beaker, Scissors, Truck, Loader2
} from "lucide-react";
import AyermedaLogo from "@/components/ui/Logo";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

const services = [
  { id: "wash-fold", title: "Wash & Fold", icon: <Shirt />, price: 15 },
  { id: "dry-clean", title: "Dry Cleaning", icon: <Wind />, price: 25 },
  { id: "ironing", title: "Ironing", icon: <Sparkles />, price: 10 },
  { id: "stain", title: "Stain Removal", icon: <Beaker />, price: 20 },
  { id: "repairs", title: "Repairs", icon: <Scissors />, price: 30 },
  { id: "special", title: "Special Care", icon: <Truck />, price: 40 },
];

export default function BookingPage() {
  const router = useRouter();
  const { token, user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [bookingData, setBookingData] = useState({
    serviceIds: [] as string[],
    address: "",
    schedule: "morning",
  });

  const toggleService = (id: string) => {
    setBookingData(prev => ({
      ...prev,
      serviceIds: prev.serviceIds.includes(id) 
        ? prev.serviceIds.filter(i => i !== id)
        : [...prev.serviceIds, id]
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await axios.post("http://localhost:5001/api/orders", {
        serviceIds: bookingData.serviceIds,
        pickupAddress: bookingData.address,
        pickupTime: bookingData.schedule,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      {/* Header */}
      <nav className="bg-white border-b border-slate-100 p-6">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group text-slate-400 hover:text-slate-900 font-bold transition-all">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <div className="flex items-center gap-2">
             <AyermedaLogo className="w-6 h-6 text-slate-900" />
             <span className="font-heading font-extrabold text-xl text-slate-900">Ayermeda</span>
          </div>
          <div className="w-24"></div> {/* Spacer */}
        </div>
      </nav>

      <main className="flex-1 container mx-auto max-w-4xl px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold font-heading text-slate-900 mb-2">Schedule Pickup</h1>
          <div className="flex gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step === i ? 'bg-slate-900 text-white' : step > i ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-500'
                }`}>
                  {step > i ? <Check className="w-4 h-4" /> : i}
                </div>
                {i < 3 && <div className="w-12 h-0.5 bg-slate-200" />}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[40px] shadow-2xl shadow-black/5 border border-slate-100 p-8 lg:p-12">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-extrabold mb-8">What do you need cleaned?</h2>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  {services.map(s => (
                    <button
                      key={s.id}
                      onClick={() => toggleService(s.id)}
                      className={`p-6 rounded-3xl border-2 text-left transition-all ${
                        bookingData.serviceIds.includes(s.id) ? 'border-slate-900 bg-slate-50' : 'border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-10 h-10 mb-4 text-slate-900"> {s.icon} </div>
                      <div className="font-bold text-lg mb-1">{s.title}</div>
                      <div className="text-slate-500 text-sm italic">Starting at ${s.price}</div>
                    </button>
                  ))}
                </div>
                <div className="mt-12 flex justify-end">
                  <button 
                    disabled={bookingData.serviceIds.length === 0}
                    onClick={() => setStep(2)}
                    className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-[1.05] transition-all disabled:opacity-50"
                  >
                    Continue <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-extrabold mb-8">When & Where?</h2>
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 px-1 flex items-center gap-2">
                       <MapPin className="w-4 h-4" /> Delivery Address
                    </label>
                    <textarea
                      rows={3}
                      value={bookingData.address}
                      onChange={(e) => setBookingData({ ...bookingData, address: e.target.value })}
                      className="block w-full px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 focus:ring-2 focus:ring-slate-900 focus:bg-white outline-none transition-all font-medium"
                      placeholder="Enter your street address, apartment, and city..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-4 px-1 flex items-center gap-2">
                       <Calendar className="w-4 h-4" /> Pickup Schedule
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {['morning', 'afternoon', 'evening'].map(t => (
                        <button
                          key={t}
                          onClick={() => setBookingData({ ...bookingData, schedule: t })}
                          className={`p-6 rounded-2xl border-2 text-center capitalize transition-all ${
                            bookingData.schedule === t ? 'border-slate-900 bg-slate-50 font-bold' : 'border-slate-100 hover:border-slate-300'
                          }`}
                        >
                          {t}
                          <div className="text-[10px] text-slate-400 font-normal">
                             {t === 'morning' ? '8AM - 12PM' : t === 'afternoon' ? '12PM - 4PM' : '4PM - 8PM'}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-12 flex justify-between">
                  <button onClick={() => setStep(1)} className="text-slate-400 font-bold hover:text-slate-900">Back</button>
                  <button 
                    disabled={!bookingData.address}
                    onClick={() => setStep(3)}
                    className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-[1.05] transition-all disabled:opacity-50"
                  >
                    Continue <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-extrabold mb-8">Ready to checkout</h2>
                <div className="bg-slate-50 p-8 rounded-3xl mb-8 space-y-4">
                  <div className="flex justify-between items-center text-slate-600">
                    <span>Selected Services</span>
                    <span className="font-bold">{bookingData.serviceIds.length}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-600">
                    <span>Pickup Window</span>
                    <span className="font-bold capitalize">{bookingData.schedule}</span>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-sm text-slate-400">Your estimated total will be calculated upon pickup and weighing. Tap below to confirm your booking.</p>
                  </div>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <button onClick={() => setStep(2)} className="text-slate-400 font-bold hover:text-slate-900">Back</button>
                  <button 
                    disabled={loading}
                    onClick={handleSubmit}
                    className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-extrabold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/10"
                  >
                    {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Confirm Booking"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
