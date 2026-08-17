"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Leaf, Mail, Heart } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      // Simulation of saving to database (newsletter table)
    }
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Leaf className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <span className="text-lg font-bold tracking-tight text-brand-700 dark:text-brand-400">
                SehatGrow
              </span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Helping Pakistani families discover, grow, cook, and purchase nutrient-dense foods at home.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">
              Explore
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/encyclopedia" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600">
                  Plant Encyclopedia
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600">
                  Shop Products
                </Link>
              </li>
              <li>
                <Link href="/recipes" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600">
                  Nutrition & Recipes
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600">
                  Growing Guides & Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Stuff */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">
              Support
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/faq" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">
              Stay Updated
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Subscribe to get seasonal planting calendars and urban farming tips for Pakistan.
            </p>
            {subscribed ? (
              <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                Shukriya! You have successfully subscribed.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Apna email likhein"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 min-w-0 px-3 py-2 text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-800 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
                />
                <button
                  type="submit"
                  className="p-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-900 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} SehatGrow. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-4 md:mt-0">
            Made with <Heart className="h-4 w-4 text-red-500 fill-current" /> for a healthier Pakistan.
          </p>
        </div>
      </div>
    </footer>
  );
}
