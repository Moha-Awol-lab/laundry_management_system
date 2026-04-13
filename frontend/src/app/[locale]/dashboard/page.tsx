"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Package, ArrowRight, CircleCheck, CircleDashed, Loader2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/authStore";
import axios from "axios";
import { useTranslations } from "next-intl";

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  items: Array<{ service: { name: string } }>;
}

export default function CustomerDashboard() {
  const t = useTranslations("Dashboard");
  const { user, token } = useAuthStore();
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

  const activeOrders = orders.filter(o => o.status !== "completed");
  const completedOrders = orders.filter(o => o.status === "completed");

  return (
    <DashboardLayout role="customer">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900">
            {t("welcome")}, {user?.name || "User"}!
          </h1>
          <p className="text-slate-500 mt-1">{t("subtitle")}</p>
        </div>
        <Link href="/book" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black shadow-lg shadow-black/10 transition-all flex items-center gap-2 hover:scale-[1.02]">
          {t("newOrder")} <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-xl text-slate-800">{t("activeOrders")}</h3>
          </div>
          <p className="text-4xl font-extrabold text-slate-900 relative z-10">{activeOrders.length}</p>
        </div>
        
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
              <CircleCheck className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-bold text-xl text-slate-800">{t("completed")}</h3>
          </div>
          <p className="text-4xl font-extrabold text-slate-900 relative z-10">{completedOrders.length}</p>
        </div>
      </div>

      <h2 className="text-2xl font-extrabold font-heading mb-6 text-slate-900">{t("trackTitle")}</h2>
      
      {loading ? (
        <div className="flex justify-center p-20">
          <Loader2 className="w-10 h-10 animate-spin text-slate-300" />
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-slate-50 rounded-3xl p-12 text-center border-2 border-dashed border-slate-200">
           <Package className="w-12 h-12 mx-auto text-slate-300 mb-4" />
           <p className="text-slate-500 font-medium">{t("noOrders")}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeOrders.map((order, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={order.id} 
              className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow gap-4"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                  <CircleDashed className="w-7 h-7 animate-spin-slow" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-800">
                    {order.items.map(it => it.service.name).join(", ") || "Order"}
                  </h4>
                  <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                    <span>ID: #{order.id.slice(0, 8)}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                    <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between md:flex-col md:items-end gap-2">
                <div className="inline-block px-4 py-1.5 bg-slate-100 text-slate-900 rounded-full text-xs font-bold uppercase tracking-wider">
                  {order.status}
                </div>
                <div className="font-extrabold text-xl text-slate-900">${order.total.toFixed(2)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
