'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { Leaf, Mail, Lock, User } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const { login, signup } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isLogin) {
      const res = await login(email, password);
      if (res.success) {
        // Enforce server-side middleware redirect verification, fallback to dashboard
        router.push('/dashboard');
        router.refresh();
      } else {
        setError(res.error || 'Invalid credentials');
        setLoading(false);
      }
    } else {
      const res = await signup(email, password, fullName);
      if (res.success) {
        router.push('/dashboard');
        router.refresh();
      } else {
        setError(res.error || 'Failed to sign up');
        setLoading(false);
      }
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="glass rounded-3xl p-6 sm:p-8 space-y-6 shadow-md relative overflow-hidden">
        <div className="glow-bg bg-brand-500/10 top-0 left-0" />

        {/* Logo Header */}
        <div className="text-center space-y-2">
          <div className="bg-brand-600 p-2.5 rounded-2xl text-white w-fit mx-auto">
            <Leaf className="h-6 w-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {isLogin ? 'Welcome Back' : 'Join SehatGrow'}
          </h1>
          <p className="text-xs text-zinc-550">
            {isLogin ? 'Sign in to access encyclopedia checklists & orders' : 'Create an account to track your home garden'}
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-3 rounded-xl text-xs font-semibold text-center border border-red-100 dark:border-red-900/50">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-[10px] font-bold text-zinc-450 dark:text-zinc-555 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ahmad Ali"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-205 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-808 focus:outline-none"
                />
                <User className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-400" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold text-zinc-455 dark:text-zinc-555 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-205 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-808 focus:outline-none"
              />
              <Mail className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-400" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-455 dark:text-zinc-555 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-205 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-808 focus:outline-none"
              />
              <Lock className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 font-bold transition-all disabled:opacity-50"
          >
            {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        {/* Toggle Login/Signup */}
        <p className="text-center text-xs text-zinc-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-brand-650 hover:underline font-bold"
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}
