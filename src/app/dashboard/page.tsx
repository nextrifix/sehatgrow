'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { mockPlants } from '../../utils/mockData';
import { supabase, isSupabaseConfigured } from '../../utils/supabase/client';
import { 
  User, 
  ShoppingBag, 
  Leaf, 
  Calendar, 
  MapPin, 
  LogOut, 
  AlertCircle,
  Plus
} from 'lucide-react';

export default function UserDashboard() {
  const router = useRouter();
  const { user, role, logout } = useAuth();

  // If not logged in, show fallback page to sign in
  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="glass rounded-3xl p-8 space-y-4">
          <AlertCircle className="h-12 w-12 text-earth-600 mx-auto" />
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white">Sign In Required</h1>
          <p className="text-sm text-zinc-550 dark:text-zinc-400">
            Please log in to view your personalized home gardening dashboard.
          </p>
          <Link
            href="/auth"
            className="w-full inline-block py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 font-bold transition-all shadow-md"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  // Mocked garden states
  const activeGardenCrops = [
    { name: 'Wheatgrass', ageDays: 5, progress: 60, status: 'Healthy', method: 'Microgreens' },
    { name: 'Moringa', ageDays: 45, progress: 30, status: 'Watering Alert', method: 'Pot Soil' },
  ];

  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      if (isSupabaseConfigured && user) {
        try {
          const { data, error } = await supabase
            .from('orders')
            .select(`
              id,
              created_at,
              total_amount,
              status,
              order_items(
                quantity,
                price,
                products(name)
              )
            `)
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

          if (data) {
            setOrders(data);
          }
        } catch (err) {
          console.error('Failed to load dashboard orders:', err);
        }
      }
      setLoadingOrders(false);
    }
    fetchOrders();
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Info */}
      <div className="glass rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center space-x-4">
          <img
            src={user.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
            alt={user.full_name || 'User'}
            className="h-16 w-16 rounded-full border border-zinc-200 dark:border-zinc-700 object-cover"
          />
          <div>
            <span className="text-xs font-bold text-brand-600 dark:text-brand-405 uppercase tracking-wider">
              Customer Dashboard (Role: {role})
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
              Salamat, {user.full_name}!
            </h1>
            <p className="text-xs text-zinc-450 dark:text-zinc-500">{user.email}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {role !== 'customer' && (
            <Link
              href={role === 'admin' ? '/admin' : '/seller'}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-750 dark:text-zinc-300 hover:bg-zinc-200/50"
            >
              Switch to Console
            </Link>
          )}
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-50 dark:bg-red-950/20 text-red-600 hover:bg-red-100/55 flex items-center gap-1.5"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Garden Tracker */}
        <div className="lg:col-span-2 space-y-8">
          {/* Active Garden crops tracker */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Leaf className="h-5 w-5 text-brand-650" /> Active Garden Tracker
              </h2>
              <button className="flex items-center gap-1 text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline">
                <Plus className="h-4 w-4" /> Add Crop
              </button>
            </div>

            <div className="space-y-4">
              {activeGardenCrops.map((crop) => (
                <div key={crop.name} className="border border-zinc-200/50 dark:border-zinc-800 p-4 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-450 uppercase">{crop.method}</span>
                      <h3 className="font-bold text-sm text-zinc-800 dark:text-zinc-200 mt-0.5">{crop.name}</h3>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      crop.status === 'Healthy'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                    }`}>
                      {crop.status}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-xs text-zinc-450 mb-1">
                      <span>Age: {crop.progress}% grew ({crop.ageDays} days)</span>
                      <span>Harvest Ready: 100%</span>
                    </div>
                    <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          crop.status === 'Healthy' ? 'bg-brand-600' : 'bg-amber-500'
                        }`}
                        style={{ width: `${crop.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order history */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-6">
              <ShoppingBag className="h-5 w-5 text-brand-650" /> Order History & Receipts
            </h2>

            <div className="space-y-4">
              {loadingOrders ? (
                <p className="text-xs text-zinc-500">Loading your transaction history...</p>
              ) : orders.length > 0 ? (
                orders.map((order) => {
                  const itemsText = order.order_items && order.order_items.length > 0
                    ? order.order_items.map((oi: any) => `${oi.products?.name || 'Item'} x${oi.quantity}`).join(', ')
                    : 'Order Details';

                  return (
                    <div key={order.id} className="bg-white dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm">
                      <div>
                        <span className="block font-bold text-zinc-808 dark:text-zinc-205">{itemsText}</span>
                        <span className="text-xs text-zinc-400">Order ID: {order.id.substring(0, 8)}... &bull; Date: {new Date(order.created_at).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-extrabold text-zinc-850 dark:text-white">Rs. {order.total_amount}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 text-xs font-bold">
                          {order.status}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-zinc-500">You haven't placed any orders yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Sowing alerts + Favorite Plants */}
        <div className="space-y-8">
          {/* Saved Plants */}
          <div className="glass rounded-3xl p-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">My Saved Plants</h3>
            <div className="space-y-3">
              {mockPlants.slice(0, 2).map((p) => (
                <Link
                  key={p.id}
                  href={`/plants/${p.slug}`}
                  className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200/50 transition-all group"
                >
                  <img src={p.image_url!} alt={p.english_name} className="h-10 w-10 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-xs font-bold text-zinc-805 dark:text-zinc-205 truncate group-hover:text-brand-650">
                      {p.english_name}
                    </span>
                    <span className="block text-[10px] text-zinc-400 italic font-semibold">{p.scientific_name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Sowing checklist */}
          <div className="glass rounded-3xl p-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Seasonal Sowing Alerts</h3>
            <p className="text-xs text-zinc-500 mb-4">Alerts based on current average temperature in Punjab & Sindh.</p>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5 bg-brand-50/20 dark:bg-brand-950/20 p-3 rounded-2xl border border-brand-100/50 dark:border-brand-900/30">
                <Calendar className="h-4.5 w-4.5 text-brand-650 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-zinc-800 dark:text-zinc-200">Moringa Pod Season</span>
                  <span className="text-zinc-500">Perfect temperature (28°C-38°C) to plant PK-1 variety seeds outdoors.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
