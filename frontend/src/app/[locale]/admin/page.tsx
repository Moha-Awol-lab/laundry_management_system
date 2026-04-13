"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Users, DollarSign, PackageOpen, LayoutDashboard, Loader2 } from "lucide-react";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import { useTranslations } from "next-intl";

interface Order {
  id: string;
  status: string;
  total: number;
  customer: { name: string };
  items: Array<{ service: { name: string } }>;
  createdAt: string;
}

export default function AdminDashboard() {
  const t = useTranslations("Admin");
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

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrdersCount = orders.filter(o => o.status !== "completed").length;
  // This would ideally come from a separate endpoint in a real app
  const totalCustomers = new Set(orders.map(o => o.customer?.name)).size;

  const stats = [
    { label: t("revenue"), value: `$${totalRevenue.toFixed(2)}`, icon: <DollarSign className="text-green-500" />, bg: "bg-green-50" },
    { label: t("active"), value: activeOrdersCount.toString(), icon: <PackageOpen className="text-slate-900" />, bg: "bg-slate-50" },
    { label: t("customers"), value: totalCustomers.toString(), icon: <Users className="text-slate-900" />, bg: "bg-slate-50" },
    { label: t("drivers"), value: "4", icon: <LayoutDashboard className="text-slate-900" />, bg: "bg-slate-50" },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900">{t("title")}</h1>
          <p className="text-slate-500 mt-1">{t("subtitle")}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110`} />
            <div className="flex items-center gap-4 mb-4 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center border border-slate-50">
                {stat.icon}
              </div>
              <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</span>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 relative z-10">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">{t("recentOrders")}</h2>
          <button className="text-sm font-bold text-slate-900 uppercase tracking-widest hover:underline">{t("viewAll")}</button>
        </div>
        
        {loading ? (
          <div className="flex justify-center p-20">
            <Loader2 className="w-10 h-10 animate-spin text-slate-200" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest leading-none">Order ID</th>
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest leading-none">Customer</th>
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest leading-none">Service</th>
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest leading-none">Status</th>
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest leading-none">Total</th>
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest leading-none">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {orders.map((order, i) => (
                  <tr key={i} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="p-6 font-bold text-slate-900 underline decoration-slate-200 underline-offset-4 cursor-pointer">
                      #{order.id.slice(0, 8)}
                    </td>
                    <td className="p-6 text-slate-700 font-medium">{order.customer?.name}</td>
                    <td className="p-6 text-slate-500">{order.items.map(it => it.service.name).join(", ")}</td>
                    <td className="p-6">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                        order.status === "washing" ? "bg-blue-50 text-blue-600" :
                        order.status === "pending" ? "bg-orange-50 text-orange-600" :
                        "bg-green-50 text-green-600"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-6 font-bold text-slate-900">${order.total.toFixed(2)}</td>
                    <td className="p-6">
                      <button className="text-slate-900 text-xs font-bold uppercase tracking-widest hover:underline decoration-slate-900 underline-offset-4">
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
