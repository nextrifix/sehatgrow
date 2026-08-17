'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'ur';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'Home': { en: 'Home', ur: 'ہوم' },
  'Encyclopedia': { en: 'Plant Encyclopedia', ur: 'پودوں کی معلومات' },
  'Climate': { en: 'Climate Planner', ur: 'موسمی گائیڈ' },
  'Compare': { en: 'Compare Plants', ur: 'موازنہ کریں' },
  'Nutrition': { en: 'Nutrient Directory', ur: 'غذائی ڈائریکٹری' },
  'Shop': { en: 'Shop', ur: 'دکان' },
  'Blog': { en: 'Articles & Guides', ur: 'بلاگ اور مضامین' },
  'Contact': { en: 'Contact & FAQ', ur: 'رابطہ اور سوالات' },
  
  // Hero & General UI
  'Search': { en: 'Search', ur: 'تلاش کریں' },
  'Cart': { en: 'Shopping Cart', ur: 'شاپنگ کارٹ' },
  'Checkout': { en: 'Checkout', ur: 'چیک آؤٹ' },
  'Sign In': { en: 'Sign In', ur: 'لاگ ان' },
  'Sign Out': { en: 'Sign Out', ur: 'لاگ آؤٹ' },
  'Difficulty': { en: 'Difficulty', ur: 'مشکل کا درجہ' },
  'Growing Time': { en: 'Growing Time', ur: 'اگنے کا وقت' },
  'Temperature': { en: 'Temperature', ur: 'درجہ حرارت' },
  'Sunlight': { en: 'Sunlight', ur: 'دھوپ کی ضرورت' },
  'Water': { en: 'Water', ur: 'پانی کی ضرورت' },
  'Harvest': { en: 'Harvest', ur: 'کٹائی' },
  'Storage': { en: 'Storage', ur: 'ذخیرہ' },
  'Recipes': { en: 'Recipes', ur: 'طریقہ پکوان' },
  'Glossary': { en: 'Glossary', ur: 'لغت' },
  'Climate Zone': { en: 'Climate Zone', ur: 'آب و ہوا کا زون' },
  
  // Search prompts
  'search_placeholder': { en: 'Search Palak, Methi, Iron, Moringa...', ur: 'پالک، میتھی، آئرن، سہانجنا تلاش کریں...' },
  'no_results': { en: 'No results found', ur: 'کوئی نتیجہ نہیں ملا' },
  'related_seeds': { en: 'Related Seed & Kits', ur: 'متعلقہ بیج اور کٹس' },
  'scientific_references': { en: 'Scientific References', ur: 'سائنسی حوالہ جات' },
  'medical_disclaimer': { en: 'Medical Disclaimer', ur: 'طبی دستبرداری' }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as Language;
    if (savedLang) {
      setLanguage(savedLang);
      document.documentElement.setAttribute('dir', savedLang === 'ur' ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('lang', savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ur' : 'en';
    setLanguage(newLang);
    localStorage.setItem('lang', newLang);
    document.documentElement.setAttribute('dir', newLang === 'ur' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', newLang);
  };

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
