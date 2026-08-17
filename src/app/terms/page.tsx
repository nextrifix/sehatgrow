import React from 'react';
import Link from 'next/link';
import { BookOpen, ArrowLeft } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/" className="inline-flex items-center text-xs font-bold text-zinc-650 hover:text-brand-650">
        <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Home
      </Link>

      <div className="glass rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b pb-4">
          <BookOpen className="h-7 w-7 text-brand-600" />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">Terms of Service</h1>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed space-y-6">
          <p>
            Last Updated: July 17, 2026.
          </p>
          <p>
            By accessing or using the SehatGrow platform, you agree to comply with and be bound by the following terms and conditions. Please read these terms carefully before placing orders or using our seed guide calculators.
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">1. Purchases and Payments</h2>
          <p>
            When purchasing products, you agree to provide accurate shipping details. EasyPaisa, JazzCash, and bank transfers must be backed by a valid 12-digit transaction ID. Fraudulent transaction claims will result in immediate profile suspension.
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">2. Deliveries across Pakistan</h2>
          <p>
            We deliver products in 2-4 working days. Delivery delays caused by regional strikes, weather anomalies, or local holidays are beyond our direct control, but we will coordinate with couriers to expedite delivery.
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">3. Content Intellectual Property</h2>
          <p>
            Our Urdu plant guides, recipes, and specialized organic treatments are intellectual property. Unauthorized commercial syndication of SehatGrow content is strictly prohibited.
          </p>
        </div>
      </div>
    </div>
  );
}
