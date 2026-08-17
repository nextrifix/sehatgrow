'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockProducts } from '../../utils/mockData';
import { 
  Shield, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Mail, 
  Plus, 
  Check, 
  AlertCircle 
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, role } = useAuth();
  const [subscribers, setSubscribers] = useState([
    { email: 'ali.khan@gmail.com', date: '2026-07-16' },
    { email: 'ayesha.bibi@yahoo.com', date: '2026-07-15' },
    { email: 'zahid.durrani@hotmail.com', date: '2026-07-14' },
  ]);
  const [newSubEmail, setNewSubEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!user || role !== 'admin') {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="glass rounded-3xl p-8 space-y-4">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white">Access Denied</h1>
          <p className="text-sm text-zinc-550 dark:text-zinc-400">
            Please log in with an administrator account to view the global analytics panel.
          </p>
        </div>
      </div>
    );
  }

  const handleAddSubscriber = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubEmail) return;

    setSubscribers([{ email: newSubEmail, date: new Date().toISOString().split('T')[0] }, ...subscribers]);
    setNewSubEmail('');
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2000);
  };

  // Mocked Low Inventory alerts
  const lowInventoryProducts = [
    { name: 'Premium Moringa Seeds - 100g', stock: 3, thresh: 10 },
    { name: 'Compressed Coco Peat Brick - 5kg', stock: 1, thresh: 5 },
  ];

  const adminStats = [
    { title: 'Global Platform Revenue', value: 'Rs. 142,500', icon: <TrendingUp className="h-6 w-6 text-brand-600" /> },
    { title: 'Total Registered Users', value: '432', icon: <Users className="h-6 w-6 text-emerald-600" /> },
    { title: 'Newsletter Subscribers', value: subscribers.length, icon: <Mail className="h-6 w-6 text-earth-600" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Banner */}
      <div className="glass rounded-3xl p-6 sm:p-8 flex items-center gap-4 shadow-sm border border-brand-100/50 dark:border-brand-900/40">
        <Shield className="h-12 w-12 text-brand-650" />
        <div>
          <span className="text-xs font-bold text-zinc-405 dark:text-zinc-500 uppercase tracking-widest">
            Administration Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
            Root Admin Control Room
          </h1>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {adminStats.map((stat) => (
          <div key={stat.title} className="glass p-6 rounded-3xl flex items-center justify-between shadow-sm">
            <div>
              <span className="block text-xs font-semibold text-zinc-450 dark:text-zinc-500 uppercase">
                {stat.title}
              </span>
              <span className="block text-2xl font-extrabold text-zinc-850 dark:text-white mt-1">
                {stat.value}
              </span>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Low Inventory Panel */}
        <div className="lg:col-span-1 glass p-6 rounded-3xl space-y-4 h-fit border border-amber-250/20">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" /> Low Inventory Alerts
          </h2>
          <div className="space-y-3">
            {lowInventoryProducts.map((prod) => (
              <div key={prod.name} className="bg-amber-50/20 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/50 p-3 rounded-2xl text-xs space-y-1">
                <span className="block font-bold text-zinc-800 dark:text-zinc-200">{prod.name}</span>
                <div className="flex justify-between text-zinc-500">
                  <span>Stock Left: <span className="font-bold text-red-600">{prod.stock}</span></span>
                  <span>Threshold: {prod.thresh}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Subscribers Manager */}
        <div className="lg:col-span-2 glass p-6 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Newsletter Subscriptions</h2>
            <form onSubmit={handleAddSubscriber} className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                required
                value={newSubEmail}
                onChange={(e) => setNewSubEmail(e.target.value)}
                placeholder="Subscribe a user..."
                className="px-3 py-1.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <button
                type="submit"
                className="bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center shrink-0"
              >
                {isSuccess ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </button>
            </form>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
            {subscribers.map((sub, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 flex justify-between items-center text-xs">
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{sub.email}</span>
                <span className="text-zinc-400">Subscribed: {sub.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
