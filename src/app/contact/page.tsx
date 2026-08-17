'use client';

import React, { useState } from 'react';
import { mockFAQs } from '../../utils/mockData';
import { Mail, Phone, MapPin, Send, HelpCircle, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const faqCategories = ['All', 'General Gardening', 'Shipping & Delivery', 'Hydroponics'];

  const filteredFAQs = mockFAQs.filter((faq) => 
    activeCategory === 'All' || faq.category === activeCategory
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white">
          Contact SehatGrow
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Need advice on seeds, hydroponic configurations, or order deliveries? Our team is ready to help.
        </p>
      </div>

      {/* Grid: Form & Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Info Column */}
        <div className="glass rounded-3xl p-6 sm:p-8 space-y-6">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-brand-650" /> Office & Contact Info
          </h2>
          <p className="text-sm text-zinc-550 dark:text-zinc-400 leading-relaxed">
            SehatGrow operates out of Karachi, shipping premium seeds and tools country-wide. Feel free to reach out via WhatsApp, phone, or email.
          </p>

          <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <div className="flex items-center space-x-3 text-sm text-zinc-650 dark:text-zinc-350">
              <MapPin className="h-5 w-5 text-brand-600" />
              <div>
                <span className="block font-bold text-zinc-700 dark:text-zinc-200">Headquarters</span>
                <span className="text-zinc-500 dark:text-zinc-400">Gulshan-e-Iqbal, Block 5, Karachi, Pakistan</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-sm text-zinc-650 dark:text-zinc-350">
              <Phone className="h-5 w-5 text-brand-600" />
              <div>
                <span className="block font-bold text-zinc-700 dark:text-zinc-200">Phone & WhatsApp</span>
                <span className="text-zinc-500 dark:text-zinc-400">+92 (300) 123-4567</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-sm text-zinc-650 dark:text-zinc-350">
              <Mail className="h-5 w-5 text-brand-600" />
              <div>
                <span className="block font-bold text-zinc-700 dark:text-zinc-200">Support Email</span>
                <span className="text-zinc-500 dark:text-zinc-400">support@sehatgrow.pk</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="glass rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-455 dark:text-zinc-550 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-455 dark:text-zinc-555 uppercase tracking-wider mb-2">
                Message / Question
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your details here..."
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 font-bold flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
          </form>

          {submitted && (
            <p className="text-xs text-brand-600 dark:text-brand-400 font-bold text-center">
              Message sent successfully! We will email you back within 24 hours.
            </p>
          )}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="space-y-8 border-t border-zinc-200/50 dark:border-zinc-850 pt-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center justify-center gap-2">
            <HelpCircle className="h-7 w-7 text-brand-650" /> Frequently Asked Questions
          </h2>
          <p className="text-sm text-zinc-500 mt-2">Find quick answers to common questions about urban growing.</p>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap gap-2 justify-center">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                activeCategory === cat
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white dark:bg-zinc-900 text-zinc-650 dark:text-zinc-350 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-850'
              }`}
            >
              {cat === 'All' ? 'All FAQs' : cat}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="max-w-3xl mx-auto space-y-4">
          {filteredFAQs.map((faq) => (
            <div key={faq.id} className="glass rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-zinc-800 dark:text-white text-base mb-2">
                {faq.question}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
