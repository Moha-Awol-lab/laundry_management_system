"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Truck, MapPin, Navigation, Clock, Loader2 } from "lucide-react";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";

interface Order {
  id: string;
  status: string;
  total: number;
  customer: { name: string; address: string };
  pickupAddress: string;
  pickupTime: string;
}

export default function DriverDashboard() {
  const { token } = useAuthStore();
  const [tasks, setTasks] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      // For now, we fetch all orders that are not completed as 'tasks'
      axios.get("http://localhost:5001/api/orders", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        setTasks(res.data.filter((o: Order) => o.status !== 'completed'));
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
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900">Driver Portal</h1>
          <p className="text-slate-500 mt-1">Manage your assigned pickups and deliveries for today.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-full text-xs font-extrabold uppercase tracking-widest">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Online
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden min-h-[500px]">
        <div className="p-8 border-b border-slate-100 flex items-center gap-3">
          <Truck className="w-6 h-6 text-slate-900" />
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">Today's Route</h2>
        </div>
        
        {loading ? (
          <div className="flex justify-center p-20">
            <Loader2 className="w-10 h-10 animate-spin text-slate-200" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="p-20 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
               <Truck className="w-10 h-10 text-slate-200" />
            </div>
            <p className="text-slate-500 max-w-xs mx-auto text-lg font-medium">No tasks assigned to you right now. Take a break!</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {tasks.map((order) => (
              <div key={order.id} className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-slate-50/30 transition-colors">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold">
                    {order.id.slice(-2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-lg font-extrabold text-slate-900">{order.customer?.name}</span>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        order.status === 'pending' ? 'bg-slate-200 text-slate-600' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
                      <MapPin className="w-4 h-4" />
                      {order.pickupAddress}
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                      <Clock className="w-4 h-4" />
                      Pickup: {order.pickupTime}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold hover:scale-[1.05] transition-all shadow-lg shadow-black/10">
                    <Navigation className="w-4 h-4" /> Navigate
                  </button>
                  <button className="flex-1 lg:flex-none border-2 border-slate-100 text-slate-900 px-8 py-3 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                    Update Status
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
