import React from 'react';
import Link from 'next/link';
import { Shield, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/" className="inline-flex items-center text-xs font-bold text-zinc-650 hover:text-brand-650">
        <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Home
      </Link>

      <div className="glass rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b pb-4">
          <Shield className="h-7 w-7 text-brand-600" />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">Privacy Policy</h1>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed space-y-6">
          <p>
            Last Updated: July 17, 2026.
          </p>
          <p>
            Welcome to SehatGrow. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and share your personal information when you browse our encyclopedia, purchase organic seeds or home gardening gear, and use our tools.
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us when you create an account, purchase products, sign up for our newsletter, or submit queries. This includes your name, email address, physical shipping address, phone number, and transaction records.
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">2. How We Use Your Information</h2>
          <p>
            We use the collected details to process your orders, ship products via our logistics partners (TCS, Leopards), send order confirmations, respond to customer inquiries, and distribute weekly gardening newsletters.
          </p>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">3. Data Sharing</h2>
          <p>
            We do not sell your personal information. We share your delivery details strictly with certified local courier services to complete deliveries in Pakistan. Payment details (EasyPaisa/JazzCash transaction codes) are verified via bank gateways securely.
          </p>
        </div>
      </div>
    </div>
  );
}
