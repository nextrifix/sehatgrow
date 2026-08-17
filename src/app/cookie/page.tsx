import React from 'react';
import Link from 'next/link';
import { HelpCircle, ArrowLeft } from 'lucide-react';

export default function CookiePolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/" className="inline-flex items-center text-xs font-bold text-zinc-650 hover:text-brand-650">
        <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Home
      </Link>

      <div className="glass rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b pb-4">
          <HelpCircle className="h-7 w-7 text-brand-600" />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">Cookie Policy</h1>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed space-y-6">
          <p>
            Last Updated: July 17, 2026.
          </p>
          <p>
            SehatGrow uses cookies and similar tracking technologies to improve your website experience.
          </p>

          <h2 className="text-lg font-bold text-zinc-808 dark:text-white mt-6">1. What are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device that help web browsers remember preferences, session logins, and cart states.
          </p>

          <h2 className="text-lg font-bold text-zinc-808 dark:text-white mt-6">2. Cookies We Use</h2>
          <p>
            - **Strictly Necessary**: Cookies used to hold items in your shopping cart during checkout and manage logged-in sessions.
            <br />
            - **Performance & Analytics**: Used anonymously to monitor search trends and page view speeds.
          </p>

          <h2 className="text-lg font-bold text-zinc-808 dark:text-white mt-6">3. Controlling Cookies</h2>
          <p>
            You can disable cookies directly through your browser settings. Note that disabling necessary cookies may prevent checkout and profile dashboard features from functioning.
          </p>
        </div>
      </div>
    </div>
  );
}
