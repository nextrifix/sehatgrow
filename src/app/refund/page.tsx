import React from 'react';
import Link from 'next/link';
import { CreditCard, ArrowLeft } from 'lucide-react';

export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/" className="inline-flex items-center text-xs font-bold text-zinc-650 hover:text-brand-650">
        <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Home
      </Link>

      <div className="glass rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b pb-4">
          <CreditCard className="h-7 w-7 text-brand-600" />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">Refund & Return Policy</h1>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed space-y-6">
          <p>
            Last Updated: July 17, 2026.
          </p>
          <p>
            At SehatGrow, customer satisfaction is our top priority. We offer detailed return guidelines to support healthy home gardening:
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">1. Non-Perishable Gardening Gear</h2>
          <p>
            Growing trays, hydroponics kits, and soil media can be returned within 7 days of delivery if they are in their original packaging, unopened, and unused. Return shipping charges are borne by the customer.
          </p>

          <h2 className="text-lg font-bold text-zinc-850 dark:text-white mt-6">2. Perishable Sowing Seeds</h2>
          <p>
            Due to storage requirements and temperature sensitivity, organic crop seeds are non-returnable once opened. If you experience poor germination rates despite following our care guides, contact support for assistance or replacement seeds.
          </p>

          <h2 className="text-lg font-bold text-zinc-850 dark:text-white mt-6">3. Refund Processing</h2>
          <p>
            Once returned items are inspected and approved, refunds are processed via EasyPaisa, JazzCash, or bank transfer within 5 working days.
          </p>
        </div>
      </div>
    </div>
  );
}
