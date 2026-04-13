"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { MapPin, Phone, CheckCircle, Navigation, Loader2 } from "lucide-react";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import { useTranslations } from "next-intl";

interface Order {
  id: string;
  status: string;
  deliveryAddress: string;
  pickupDate: string;
  customer: { name: string };
  items: Array<{ service: { name: string } }>;
}

export default function DriverDashboard() {
  const t = useTranslations("Driver");
  const { token } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      axios.get("http://localhost:5000/api/orders", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
    }
  }, [token]);

  return (
    <DashboardLayout role="driver">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900">{t("title")}</h1>
          <p className="text-slate-500 mt-1">{t("subtitle")}</p>
        </div>
        <div className="bg-green-50 text-green-700 px-5 py-2.5 rounded-full text-sm font-extrabold flex items-center gap-2 border border-green-100 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
          {t("online")}
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-extrabold font-heading text-slate-900 mb-6">{t("routeTitle")}</h2>
        
        {loading ? (
          <div className="flex justify-center p-20">
            <Loader2 className="w-10 h-10 animate-spin text-slate-200" />
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-slate-50 rounded-[32px] p-12 text-center border-2 border-dashed border-slate-200">
             <MapPin className="w-12 h-12 mx-auto text-slate-300 mb-4" />
             <p className="text-slate-500 font-medium">{t("noTasks")}</p>
          </div>
        ) : (
          orders.map((task, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col gap-6">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${task.status === "pending" ? "bg-orange-100" : "bg-blue-100"} flex items-center justify-center shrink-0`}>
                    <MapPin className={`w-7 h-7 ${task.status === "pending" ? "text-orange-600" : "text-blue-600"}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-extrabold uppercase tracking-widest ${task.status === "pending" ? "text-orange-600" : "text-blue-600"}`}>
                        {task.status}
                      </span>
                      <span className="text-xs font-bold text-slate-400">#{task.id.slice(0, 8)}</span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900">{task.customer?.name}</h3>
                  </div>
                </div>
                <div className="flex flex-col md:items-end">
                  <div className="text-lg font-extrabold text-slate-900">
                    {task.pickupDate ? new Date(task.pickupDate).toLocaleDateString() : "ASAP"}
                  </div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Scheduled</div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl flex items-start gap-4 border border-slate-100/50">
                <Navigation className="w-6 h-6 text-slate-400 shrink-0 mt-0.5" />
                <p className="font-bold text-slate-700 text-lg leading-tight">{task.deliveryAddress}</p>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button className="flex-1 min-w-[140px] bg-slate-900 text-white py-4 rounded-2xl font-extrabold hover:bg-black transition-all flex items-center justify-center gap-3 shadow-lg shadow-black/5 hover:scale-[1.02]">
                  <Navigation className="w-5 h-5" /> {t("navigate")}
                </button>
                <button className="w-14 h-14 bg-slate-100 text-slate-900 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </button>
                <button className="w-14 h-14 bg-green-100 text-green-700 rounded-2xl font-bold hover:bg-green-200 transition-all flex items-center justify-center shrink-0">
                  <CheckCircle className="w-7 h-7" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
