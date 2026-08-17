import React from 'react';
import Link from 'next/link';
import { Leaf, ArrowLeft, Heart, Sparkles, MapPin } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/" className="inline-flex items-center text-xs font-bold text-zinc-650 hover:text-brand-650">
        <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Home
      </Link>

      <div className="glass rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5 border-b pb-4">
          <Leaf className="h-7 w-7 text-brand-600" />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">About SehatGrow</h1>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed space-y-6">
          <p>
            **SehatGrow** is Pakistan's premier educational and commerce platform dedicated to organic home gardening, crop nutrition, and sustainable agricultural systems.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <div className="p-4 bg-emerald-50/30 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl text-center space-y-2">
              <Heart className="h-6 w-6 text-brand-600 mx-auto" />
              <span className="font-bold text-xs block uppercase">Our Mission</span>
              <p className="text-[11px] text-zinc-550">Empower Pakistani families to discover, grow, and consume nutrient-dense foods.</p>
            </div>
            <div className="p-4 bg-brand-50/20 dark:bg-brand-950/20 border border-brand-100/30 dark:border-brand-900/30 rounded-2xl text-center space-y-2">
              <Sparkles className="h-6 w-6 text-amber-500 mx-auto" />
              <span className="font-bold text-xs block uppercase">Our Vision</span>
              <p className="text-[11px] text-zinc-550">Provide peer-reviewed scientific gardening checklists and non-GMO seeds.</p>
            </div>
            <div className="p-4 bg-indigo-50/20 dark:bg-indigo-950/20 border border-indigo-100/30 dark:border-indigo-900/30 rounded-2xl text-center space-y-2">
              <MapPin className="h-6 w-6 text-indigo-600 mx-auto" />
              <span className="font-bold text-xs block uppercase">Locally Tailored</span>
              <p className="text-[11px] text-zinc-550">Optimize sowing schedules for Karachi, Lahore, Quetta, and Gilgit climates.</p>
            </div>
          </div>

          <h2 className="text-lg font-bold text-zinc-800 dark:text-white mt-6">Why Education First?</h2>
          <p>
            SehatGrow stands for quality and verified knowledge. We are not just a seed shop. Every crop care sheet is curated and reviewed by our Advisory Board. We support traditional healing methods and provide scientific references (PMID validations) to help growers understand nutrition and make informed choices.
          </p>
        </div>
      </div>
    </div>
  );
}
