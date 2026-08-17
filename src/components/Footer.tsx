'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Leaf, Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const categories = [
    { name: 'Sprouts & Microgreens', href: '/shop?category=microgreens-sprouting' },
    { name: 'Organic Seeds', href: '/shop?category=seeds' },
    { name: 'Hydroponics Supplies', href: '/shop?category=hydroponics-aeroponics' },
    { name: 'Growing Kits', href: '/shop?category=grow-media-kits' },
  ];

  const resources = [
    { name: 'Plant Encyclopedia', href: '/plants' },
    { name: 'Growing Calendars', href: '/plants' },
    { name: 'Healthy Recipes', href: '/blog' },
    { name: 'Community FAQs', href: '/contact' },
  ];

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950/40 border-t border-zinc-200/50 dark:border-zinc-800/50 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-brand-600 p-1.5 rounded-lg text-white">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-brand-700 to-emerald-600 dark:from-brand-400 dark:to-emerald-400 bg-clip-text text-transparent">
                SehatGrow
              </span>
            </Link>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Empowering Pakistani families to grow, cook, and eat nutrient-dense, clean foods right at home.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center text-sm text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-4 w-4 mr-2 text-brand-600 dark:text-brand-400" />
                <span>Gulshan-e-Iqbal, Karachi, Pakistan</span>
              </div>
              <div className="flex items-center text-sm text-zinc-500 dark:text-zinc-400">
                <Phone className="h-4 w-4 mr-2 text-brand-600 dark:text-brand-400" />
                <span>+92 (300) 123-4567</span>
              </div>
              <div className="flex items-center text-sm text-zinc-500 dark:text-zinc-400">
                <Mail className="h-4 w-4 mr-2 text-brand-600 dark:text-brand-400" />
                <span>support@sehatgrow.pk</span>
              </div>
            </div>
          </div>

          {/* Shop Categories */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">
              Shop Marketplace
            </h3>
            <ul className="space-y-2">
              {categories.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Educational Resources */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">
              Knowledge Base
            </h3>
            <ul className="space-y-2">
              {resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider">
              Join Our Newsletter
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Get Pakistani climate sowing alerts, microgreen hacks, and healthy recipes delivered weekly.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-1">
              <input
                type="email"
                required
                placeholder="Enter email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-transparent outline-none border-none text-zinc-800 dark:text-zinc-100 placeholder-zinc-400"
              />
              <button
                type="submit"
                className="bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-brand-600 dark:text-brand-400 font-medium">
                Shukriya! Subscribed successfully. Check your email.
              </p>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-zinc-200/50 dark:border-zinc-850 pt-8 flex flex-col sm:flex-row items-center justify-between text-zinc-500 dark:text-zinc-400">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} SehatGrow (Private) Limited. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6 mt-4 sm:mt-0 text-xs">
            <Link href="/about" className="hover:text-brand-600">About Us</Link>
            <Link href="/privacy" className="hover:text-brand-600">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-600">Terms</Link>
            <Link href="/refund" className="hover:text-brand-600">Refunds</Link>
            <Link href="/shipping" className="hover:text-brand-600">Shipping</Link>
            <Link href="/cookie" className="hover:text-brand-600">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
