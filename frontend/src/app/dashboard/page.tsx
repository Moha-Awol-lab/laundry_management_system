"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Plus, Package, Clock, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";

interface Order {
  id: string;
  status: string;
  total: number;
  items: Array<{ service: { name: string } }>;
  createdAt: string;
}

export default function CustomerDashboard() {
  const { token, user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      axios.get("http://localhost:5001/api/orders", {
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

  const activeOrders = orders.filter(o => o.status !== 'completed');
  const completedOrders = orders.filter(o => o.status === 'completed');

  return (
    <DashboardLayout role="customer">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900">Welcome, {user?.name}</h1>
          <p className="text-slate-500 mt-1">Here is the status of your recent laundry orders.</p>
        </div>
        <Link href="/book">
          <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-[1.05] transition-all shadow-xl shadow-black/10">
            <Plus className="w-5 h-5" /> New Order
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-900">
             <Clock className="w-7 h-7" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Active Orders</div>
            <div className="text-3xl font-extrabold text-slate-900">{activeOrders.length}</div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
             <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Completed</div>
            <div className="text-3xl font-extrabold text-slate-900">{completedOrders.length}</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100">
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">Current Orders Track</h2>
        </div>
        
        {loading ? (
          <div className="flex justify-center p-20">
            <Loader2 className="w-10 h-10 animate-spin text-slate-200" />
          </div>
        ) : orders.length === 0 ? (
          <div className="p-20 text-center">
            <Package className="w-16 h-16 text-slate-100 mx-auto mb-4" />
            <p className="text-slate-500 max-w-xs mx-auto">You haven't placed any orders yet. Click 'New Order' to start!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest">Order ID</th>
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest">Service</th>
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="p-6 font-bold text-xs text-slate-500 uppercase tracking-widest text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="p-6 font-bold text-slate-900 underline decoration-slate-200 underline-offset-4">#{order.id.slice(0, 8)}</td>
                    <td className="p-6 text-slate-700 font-medium">{order.items.map(it => it.service.name).join(", ")}</td>
                    <td className="p-6">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                        order.status === "washing" ? "bg-blue-50 text-blue-600" :
                        order.status === "pending" ? "bg-orange-50 text-orange-600" :
                        "bg-green-50 text-green-600"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-6 font-bold text-slate-900 text-right">${order.total.toFixed(2)}</td>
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
