'use client';

import React from 'react';
import Link from 'next/link';
import { mockPlants, mockProducts, mockBlogs } from '../utils/mockData';
import {
  BookOpen,
  ShoppingBag,
  TrendingUp,
  Award,
  ArrowRight,
  Sparkles,
  Calendar,
  Layers,
  Search,
  Droplet
} from 'lucide-react';

export default function Home() {
  const featuredPlants = mockPlants.slice(0, 3);
  const featuredProducts = mockProducts.slice(0, 3);
  const latestBlogs = mockBlogs.slice(0, 2);

  // Simple sowing wheel display for Pakistani seasons
  const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });

  const seasonalSowing = [
    { name: 'Moringa (Sohanjana)', type: 'Medicinal Tree', difficulty: 'Easy' },
    { name: 'Coriander (Dhania)', type: 'Herb', difficulty: 'Easy' },
    { name: 'Wheatgrass', type: 'Sprouts & Greens', difficulty: 'Easy' },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Decorative Glow Elements */}
      <div className="glow-bg bg-emerald-500/10 top-20 left-10" />
      <div className="glow-bg bg-earth-500/10 bottom-40 right-10" />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-brand-100 dark:bg-brand-950/50 text-brand-800 dark:text-brand-400 border border-brand-200 dark:border-brand-900 mb-6">
          <Sparkles className="h-3 w-3" /> Pakistan's First Smart Gardening Platform
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto leading-tight text-zinc-900 dark:text-white">
          Discover, Grow, and Cook{' '}
          <span className="bg-gradient-to-r from-brand-600 via-emerald-500 to-earth-500 bg-clip-text text-transparent">
            Nutrient-Dense Foods
          </span>{' '}
          at Home
        </h1>
        <p className="text-base sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          From microgreens on your kitchen counter to hydroponic tomatoes on your rooftop. Discover expert Pakistani climate growing guides, buy premium seeds, and track your family's health.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/plants"
            className="px-8 py-4 rounded-2xl text-base font-semibold bg-brand-705 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 shadow-md shadow-brand-500/15 flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
          >
            <BookOpen className="h-5 w-5" /> Explore Plant Encyclopedia
          </Link>
          <Link
            href="/shop"
            className="px-8 py-4 rounded-2xl text-base font-semibold glass hover:bg-zinc-150/50 text-zinc-800 dark:text-zinc-200 flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
          >
            <ShoppingBag className="h-5 w-5" /> Shop Seed & Grow Kits
          </Link>
        </div>
      </section>

      {/* Core Features / Pillars */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-200/50 dark:border-zinc-900">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Our Four Core Pillars</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">How SehatGrow helps you achieve nutritional self-reliance.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="glass p-6 rounded-3xl relative overflow-hidden transition-all hover:scale-[1.02] duration-300">
            <div className="bg-brand-100 dark:bg-brand-950/60 p-3 rounded-2xl text-brand-700 dark:text-brand-400 w-fit mb-4">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-850 dark:text-white mb-2">Education First</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Every crop details temperatures, Urdu terminology, and medical studies. We value trust before transaction.
            </p>
          </div>

          <div className="glass p-6 rounded-3xl relative overflow-hidden transition-all hover:scale-[1.02] duration-300">
            <div className="bg-emerald-100 dark:bg-emerald-950/60 p-3 rounded-2xl text-emerald-700 dark:text-emerald-400 w-fit mb-4">
              <Droplet className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-850 dark:text-white mb-2">Smart Growing</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Learn hydroponics, aeroponics, microgreens, and container methods adapted for Pakistan's hot climate.
            </p>
          </div>

          <div className="glass p-6 rounded-3xl relative overflow-hidden transition-all hover:scale-[1.02] duration-300">
            <div className="bg-earth-100 dark:bg-earth-950/60 p-3 rounded-2xl text-earth-700 dark:text-earth-400 w-fit mb-4">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-850 dark:text-white mb-2">High Quality Shop</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Purchase organic seed batches, food-grade grow trays, cocopeat, and custom soil solutions with COD.
            </p>
          </div>

          <div className="glass p-6 rounded-3xl relative overflow-hidden transition-all hover:scale-[1.02] duration-300">
            <div className="bg-amber-100 dark:bg-amber-950/60 p-3 rounded-2xl text-amber-700 dark:text-amber-400 w-fit mb-4">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-850 dark:text-white mb-2">Health Tracking</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Analyze microgreen nutrition counts, search for recipes, and learn about potential crop risks.
            </p>
          </div>
        </div>
      </section>

      {/* Sowing Calendar Banner */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass rounded-3xl p-8 bg-gradient-to-br from-brand-900/10 via-zinc-900/5 to-transparent border border-brand-200/20 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-brand-700 dark:text-brand-400 font-semibold text-sm">
              <Calendar className="h-5 w-5" /> Seasonal Sowing Guide
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              What to Plant in <span className="text-brand-600 dark:text-brand-400">{currentMonth}</span> in Pakistan?
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl">
              Don't waste seeds planting out of season. Our climate calendar guides you based on real-time temperature ranges in Punjab, Sindh, KPK, and Balochistan.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto shrink-0">
            {seasonalSowing.map((sow) => (
              <div key={sow.name} className="bg-white dark:bg-zinc-900/80 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800 shadow-sm min-w-[180px]">
                <span className="block text-[10px] font-bold text-earth-605 uppercase tracking-wider mb-1">{sow.type}</span>
                <span className="block font-semibold text-sm text-zinc-800 dark:text-zinc-200">{sow.name}</span>
                <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-450 font-bold">
                  {sow.difficulty}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Plants */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Featured Plants & Herbs</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">Explore names, medical uses, and care guides.</p>
          </div>
          <Link
            href="/plants"
            className="text-sm font-semibold text-brand-700 dark:text-brand-450 hover:text-brand-800 dark:hover:text-brand-350 flex items-center gap-1 group"
          >
            View All Plants <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPlants.map((plant) => (
            <div key={plant.id} className="glass rounded-3xl overflow-hidden shadow-sm flex flex-col group h-full">
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={plant.image_url || '/placeholder.jpg'}
                  alt={plant.english_name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-brand-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                  {plant.growing_difficulty}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-500 mb-2">
                    <span>{plant.family}</span>
                    <span className="font-semibold text-brand-600 dark:text-brand-400 italic">
                      {plant.scientific_name}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-450 transition-colors">
                    {plant.english_name}{' '}
                    <span className="text-zinc-400 font-medium text-lg ml-1">({plant.urdu_name})</span>
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-3 line-clamp-3">
                    {plant.description}
                  </p>
                </div>
                <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800/80 mt-6 flex justify-between items-center">
                  <span className="text-xs text-zinc-450 dark:text-zinc-500">Time: {plant.growing_time}</span>
                  <Link
                    href={`/plants/${plant.slug}`}
                    className="text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline flex items-center gap-1"
                  >
                    View Guide <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-200/50 dark:border-zinc-900">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Shop Seed & Grow Kits</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">Organic, pesticide-free seeds and accessories.</p>
          </div>
          <Link
            href="/shop"
            className="text-sm font-semibold text-brand-700 dark:text-brand-450 hover:text-brand-800 dark:hover:text-brand-350 flex items-center gap-1 group"
          >
            Visit Marketplace <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="glass rounded-3xl overflow-hidden shadow-sm flex flex-col group h-full justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={product.image_urls[0] || '/placeholder.jpg'}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.compare_at_price && (
                    <div className="absolute top-4 right-4 bg-earth-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                      Discount
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white line-clamp-1 group-hover:text-brand-600 dark:group-hover:text-brand-450 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2">
                    {product.description}
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-zinc-100 dark:border-zinc-800/80 mt-2 flex justify-between items-center">
                <div className="flex items-baseline space-x-2">
                  <span className="text-lg font-extrabold text-zinc-850 dark:text-white">Rs. {product.price}</span>
                  {product.compare_at_price && (
                    <span className="text-xs text-zinc-400 line-through">Rs. {product.compare_at_price}</span>
                  )}
                </div>
                <Link
                  href={`/shop/${product.slug}`}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Blogs / Recipes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-200/50 dark:border-zinc-900">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Grow Guides & Recipes</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">Latest educational blogs and traditional recipes.</p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-semibold text-brand-700 dark:text-brand-450 hover:text-brand-800 dark:hover:text-brand-350 flex items-center gap-1 group"
          >
            Read All Articles <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {latestBlogs.map((blog) => (
            <div key={blog.id} className="glass rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row group h-full">
              <div className="relative h-48 md:h-full md:w-2/5 overflow-hidden shrink-0">
                <img
                  src={blog.image_url || '/placeholder.jpg'}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <span className="block text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-2">
                    Growing Guides
                  </span>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-450 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-3 line-clamp-3">
                    {blog.content}
                  </p>
                </div>
                <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800/80 mt-6 flex justify-between items-center">
                  <span className="text-xs text-zinc-400">Published: {new Date(blog.published_at!).toLocaleDateString()}</span>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline flex items-center gap-1"
                  >
                    Read More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
