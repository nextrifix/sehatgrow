'use client';

import React, { useState } from 'react';
import { mockGlossary } from '../../utils/dataEngine';
import { useLanguage } from '../../context/LanguageContext';
import { Book, Search, Sparkles } from 'lucide-react';

export default function GlossaryPage() {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGlossary = mockGlossary.filter((item) => {
    const cleanQ = searchQuery.toLowerCase().trim();
    if (!cleanQ) return true;

    return (
      item.term.toLowerCase().includes(cleanQ) ||
      item.urdu_term.includes(searchQuery) ||
      item.definition.toLowerCase().includes(cleanQ) ||
      item.urdu_definition.includes(searchQuery)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 relative">
      <div className="glow-bg bg-brand-500/5 top-10 right-10" />

      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white">
          {language === 'ur' ? 'باغبانی اور زرعی لغت' : 'Gardening & Agricultural Glossary'}
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          {language === 'ur'
            ? 'پاکستان میں گھر پر پودے اگانے اور غذائیت کے متعلق تمام تکنیکی اصطلاحات کا اردو ترجمہ اور تشریح۔'
            : 'Key horticultural, nutritional, and organic soil terms simplified for home growing in Pakistan.'}
        </p>
      </div>

      {/* Search Box */}
      <div className="max-w-md mx-auto relative">
        <input
          type="text"
          placeholder={language === 'ur' ? 'اصطلاح تلاش کریں...' : 'Search terms (e.g. Bolting, Cocopeat)...'}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 pl-10 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-808 dark:text-zinc-208 focus:outline-none"
        />
        <Search className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-400" />
      </div>

      {/* Glossary terms grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-850 dark:text-white border-b border-zinc-100 dark:border-zinc-850 pb-2 flex items-center gap-2">
          <Book className="h-5 w-5 text-brand-650" />{' '}
          {language === 'ur' ? `کل اصطلاحات (${filteredGlossary.length})` : `All Definitions (${filteredGlossary.length})`}
        </h2>

        {filteredGlossary.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredGlossary.map((item, idx) => (
              <div key={idx} className="glass p-6 rounded-3xl space-y-3 hover:scale-[1.01] transition-transform">
                <div className="flex justify-between items-start border-b border-zinc-100 dark:border-zinc-850 pb-2">
                  <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">
                    {item.term}
                  </h3>
                  <span className="text-brand-650 dark:text-brand-400 font-bold text-sm sm:text-base" dir="rtl">
                    {item.urdu_term}
                  </span>
                </div>
                
                <div className="space-y-2">
                  {language === 'ur' ? (
                    <p className="text-xs sm:text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed text-right" dir="rtl">
                      {item.urdu_definition}
                    </p>
                  ) : (
                    <p className="text-xs sm:text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed">
                      {item.definition}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass text-center py-16 max-w-sm mx-auto">
            <Book className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
            <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">
              {language === 'ur' ? 'کوئی اصطلاح نہیں ملی' : 'No Terms Found'}
            </h3>
          </div>
        )}
      </div>
    </div>
  );
}
