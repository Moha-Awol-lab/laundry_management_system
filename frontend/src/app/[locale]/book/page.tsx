"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, ChevronRight, Calendar, MapPin, Loader2, CreditCard } from "lucide-react";
import { useTranslations } from "next-intl";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

interface Service {
  id: string;
  name: string;
  price: number;
  description: string;
}

export default function BookingPage() {
  const t = useTranslations("Booking");
  const router = useRouter();
  const { token, user } = useAuthStore();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [services, setServices] = useState<Service[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    street: "",
    apt: "",
    zip: "",
    pickupDate: "",
    timeSlot: "Morning (8AM - 12PM)"
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const steps = t.raw("steps");

  useEffect(() => {
    // Redirect if not logged in
    if (!token) {
      router.push("/login?redirect=/book");
      return;
    }

    // Fetch services
    axios.get("http://localhost:5000/api/services")
      .then(res => setServices(res.data))
      .catch(err => console.error("Failed to fetch services", err));
  }, [token, router]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleConfirmOrder = async () => {
    setLoading(true);
    setError("");

    try {
      const orderItems = selectedServices.map(sid => ({
        serviceId: sid,
        quantity: 1 // Default for now
      }));

      await axios.post("http://localhost:5000/api/orders", {
        items: orderItems,
        pickupDate: formData.pickupDate,
        deliveryAddress: `${formData.street}, ${formData.apt}, ${formData.zip}`
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      router.push("/dashboard");
    } catch (err: any) {
      setError("Failed to place order. Please check all fields.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-foreground/70 hover:text-slate-900 transition-colors mb-8 font-medium">
          <ArrowLeft className="w-5 h-5" />
          <span>{t("back")}</span>
        </Link>
        
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight mb-6 font-heading">{t("title")}</h1>
          
          {/* Progress Bar */}
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-10 rounded-full" />
            
            <motion.div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-slate-900 -z-10 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
            
            {steps.map((step: string, idx: number) => (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors border-4 border-background ${
                  idx < currentStep ? "bg-slate-900 text-white" : 
                  idx === currentStep ? "bg-slate-900 shadow-lg shadow-black/10 text-white ring-4 ring-slate-100" : 
                  "bg-slate-200 text-foreground/50"
                }`}>
                  {idx < currentStep ? <Check className="w-5 h-5" /> : idx + 1}
                </div>
                <span className={`text-xs font-bold hidden md:block uppercase tracking-wider ${idx <= currentStep ? "text-slate-900" : "text-foreground/50"}`}>
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold text-center">
            {error}
          </div>
        )}

        <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-100 shadow-xl relative overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait">
            {currentStep === 0 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold font-heading">{t("question")}</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <div 
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                        selectedServices.includes(service.id) 
                          ? "border-slate-900 bg-slate-50" 
                          : "border-slate-100 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold">{service.name}</h3>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedServices.includes(service.id) ? "border-slate-900 bg-slate-900" : "border-slate-300"
                        }`}>
                          {selectedServices.includes(service.id) && <Check className="w-4 h-4 text-white" />}
                        </div>
                      </div>
                      <p className="text-sm text-slate-500 mb-4">{service.description}</p>
                      <span className="inline-block px-3 py-1 bg-slate-100 text-slate-900 rounded-lg text-xs font-bold">
                        ${service.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 1 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h2 className="text-2xl font-bold font-heading">{t("whereWhen")}</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-bold flex items-center gap-2 text-slate-900"><MapPin className="w-5 h-5" /> {t("address")}</h3>
                    <input 
                      type="text" 
                      placeholder={t("street")} 
                      value={formData.street}
                      onChange={(e) => setFormData({...formData, street: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-900 outline-none transition-all" 
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        placeholder={t("apt")} 
                        value={formData.apt}
                        onChange={(e) => setFormData({...formData, apt: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-900 outline-none transition-all" 
                      />
                      <input 
                        type="text" 
                        placeholder={t("zip")} 
                        value={formData.zip}
                        onChange={(e) => setFormData({...formData, zip: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-900 outline-none transition-all" 
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold flex items-center gap-2 text-slate-900"><Calendar className="w-5 h-5" /> {t("schedule")}</h3>
                    <input 
                      type="date" 
                      value={formData.pickupDate}
                      onChange={(e) => setFormData({...formData, pickupDate: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-900 outline-none transition-all" 
                    />
                    <select 
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({...formData, timeSlot: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-slate-900 outline-none transition-all appearance-none"
                    >
                      <option>{t("morning")}</option>
                      <option>{t("afternoon")}</option>
                      <option>{t("evening")}</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <CreditCard className="w-10 h-10 text-slate-900" />
                  </div>
                  <h2 className="text-3xl font-extrabold font-heading text-slate-900">{t("ready")}</h2>
                  <p className="text-slate-500 max-w-md mt-2">{t("readyDesc")}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="mt-12 flex items-center justify-between pt-6 border-t font-medium">
            <button 
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`px-6 py-3 rounded-xl transition-all font-bold ${currentStep === 0 ? "opacity-0 cursor-default" : "hover:bg-slate-100 text-slate-500"}`}
            >
              {t("prev")}
            </button>
            <button 
              onClick={currentStep === steps.length - 1 ? handleConfirmOrder : handleNext}
              disabled={loading || (currentStep === 0 && selectedServices.length === 0) || (currentStep === 1 && !formData.pickupDate)}
              className="px-8 py-4 bg-slate-900 text-white rounded-xl hover:bg-black shadow-lg shadow-black/10 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02]"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              {currentStep === steps.length - 1 ? t("confirm") : t("continue")}
              {currentStep !== steps.length - 1 && <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
