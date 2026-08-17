import React from 'react';
import Link from 'next/link';
import { Truck, ArrowLeft } from 'lucide-react';

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/" className="inline-flex items-center text-xs font-bold text-zinc-650 hover:text-brand-650">
        <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Home
      </Link>

      <div className="glass rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b pb-4">
          <Truck className="h-7 w-7 text-brand-600" />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">Shipping Policy</h1>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed space-y-6">
          <p>
            Last Updated: July 17, 2026.
          </p>
          <p>
            We deliver organic seeds and high-quality gardening supplies all over Pakistan. Read our shipping terms below:
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">1. Courier Partners & Tracking</h2>
          <p>
            All shipments are dispatched via reliable local logistics networks, primarily TCS and Leopards Courier. A tracking link will be shared via email and SMS as soon as the package leaves our warehouse.
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">2. Rates & Free Shipping</h2>
          <p>
            - **Flat Shipping Rate**: Rs. 150 flat shipping across Pakistan.
            <br />
            - **Free Shipping Limit**: Orders totaling Rs. 1,500 or more qualify for free delivery.
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">3. Delivery Timelines</h2>
          <p>
            - **Major Cities (Karachi, Lahore, Islamabad, Rawalpindi)**: 2-3 working days.
            <br />
            - **Other Cities & Districts**: 3-5 working days.
            <br />
            Orders placed before 2:00 PM are processed and handed over to couriers on the same day.
          </p>
        </div>
      </div>
    </div>
  );
}
