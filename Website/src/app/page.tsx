"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_PLANTS, MOCK_PRODUCTS, MOCK_BLOGS } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import { ArrowRight, Leaf, Shield, BookOpen, ShoppingBag, Award, Sparkles } from "lucide-react";

export default function Home() {
  const { addToCart } = useCart();

  return (
    <>
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 px-4 md:px-8 bg-gradient-to-b from-brand-50 to-white dark:from-brand-950/20 dark:to-transparent">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Left */}
            <div className="space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-800 dark:text-brand-300 text-xs font-semibold">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Nourishing Families, One Seed at a Time</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                Grow Your Own <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">Nutrient-Dense</span> Food at Home
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
                Discover Pakistan's premier platform for home gardening, microgreens, sprouts, and sustainable urban farming. We put education first to build a healthier nation.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/encyclopedia"
                  className="inline-flex items-center justify-center px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg transition-colors shadow-sm gap-2"
                >
                  <span>Plant Encyclopedia</span>
                  <BookOpen className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-700 bg-[var(--card)] hover:bg-gray-50 dark:hover:bg-gray-900 font-medium rounded-lg transition-colors gap-2"
                >
                  <span>Shop Starter Kits</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Hero Right - Interactive Info Board */}
            <div className="relative">
              <div className="absolute inset-0 bg-brand-500 rounded-2xl filter blur-3xl opacity-10 dark:opacity-20"></div>
              <div className="relative bg-white dark:bg-gray-950 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-800 dark:text-gray-200">How Sprouting Works in 3 Steps</span>
                  <Leaf className="h-5 w-5 text-brand-500" />
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 font-bold">1</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Soak & Drain</h4>
                      <p className="text-sm text-gray-500">Soak organic seeds overnight, then drain them in a jar fitted with a mesh lid.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 font-bold">2</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Rinse Twice Daily</h4>
                      <p className="text-sm text-gray-500">Rinse with cool water morning and evening to maintain moisture and prevent mold.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 font-bold">3</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Harvest in 5 Days</h4>
                      <p className="text-sm text-gray-500">Harvest nutrient-dense sprouts, green them up in direct sunlight, and enjoy!</p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center text-xs text-gray-500">
                  <span>Difficulty: Very Easy</span>
                  <span>Estimated Time: 5-7 Days</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Education First Core Principles */}
        <section className="py-16 px-4 md:px-8 border-t border-b border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950/20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Why SehatGrow? Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 text-center space-y-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                <div className="inline-flex p-3 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-400">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">1. Education First</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  We empower you with Urdu and Roman Urdu growing guides, nutrition analysis, and clinical research data before selling products.
                </p>
              </div>

              <div className="p-6 text-center space-y-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                <div className="inline-flex p-3 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-400">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">2. Absolute Trust</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  We source only certified pathogen-free seeds, testing every batch to protect your family's health and ensure clean nutrition.
                </p>
              </div>

              <div className="p-6 text-center space-y-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                <div className="inline-flex p-3 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-400">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">3. Local Adaptation</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  All growing parameters are tailored specifically to the climate of Punjab, Sindh, KPK, and Balochistan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Plants & Encyclopedia teaser */}
        <section className="py-16 px-4 md:px-8">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Explore Plant Encyclopedia</h2>
                <p className="text-gray-600 dark:text-gray-400">Learn about nutrition, risks, and local growing schedules.</p>
              </div>
              <Link href="/encyclopedia" className="group inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 font-semibold hover:underline">
                <span>View all plants</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MOCK_PLANTS.map((plant) => (
                <div key={plant.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{plant.english_name}</h3>
                        <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold">{plant.scientific_name}</p>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-brand-50 dark:bg-brand-900/20 text-brand-800 dark:text-brand-400">
                        {plant.growing_difficulty}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="font-medium text-gray-800 dark:text-gray-200">{plant.urdu_name}</span>
                      <span>•</span>
                      <span className="italic">{plant.roman_urdu}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                      {plant.description}
                    </p>
                  </div>
                  <div className="p-6 pt-0 border-t border-gray-100 dark:border-gray-800/40 bg-gray-50/50 dark:bg-gray-900/30 flex justify-between items-center">
                    <span className="text-xs text-gray-500">Matures in {plant.growing_time}</span>
                    <Link href={`/encyclopedia/${plant.slug}`} className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
                      Read Guide
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products & Shop teaser */}
        <section className="py-16 px-4 md:px-8 bg-gray-50 dark:bg-gray-950/20 border-t border-b border-gray-200/50 dark:border-gray-900">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Shop Growing Essentials</h2>
                <p className="text-gray-600 dark:text-gray-400">Pathogen-tested seeds and premium organic accessories.</p>
              </div>
              <Link href="/shop" className="group inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 font-semibold hover:underline">
                <span>Browse Shop</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MOCK_PRODUCTS.slice(0, 4).map((product) => (
                <div key={product.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-6">
                    <ShoppingBag className="h-12 w-12 text-gray-400" />
                    {product.compare_at_price && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                        Sale
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-grow space-y-2">
                    <span className="text-[10px] uppercase font-bold text-brand-600 dark:text-brand-400 tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{product.description}</p>
                    <div className="flex items-baseline gap-2 pt-2">
                      <span className="text-lg font-extrabold text-gray-900 dark:text-white">Rs. {product.price}</span>
                      {product.compare_at_price && (
                        <span className="text-xs line-through text-gray-400">Rs. {product.compare_at_price}</span>
                      )}
                    </div>
                  </div>
                  <div className="p-5 pt-0">
                    <button
                      onClick={() => addToCart({ id: product.id, name: product.name, price: product.price })}
                      className="w-full py-2 bg-brand-600 hover:bg-brand-700 dark:bg-brand-750 dark:hover:bg-brand-800 text-white font-medium text-sm rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Blog Articles */}
        <section className="py-16 px-4 md:px-8">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Growing Tips & Advice</h2>
              <p className="text-gray-600 dark:text-gray-400">Expert articles tailored for urban farming and climate in Pakistan.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {MOCK_BLOGS.map((blog) => (
                <article key={blog.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row hover:shadow-md transition-shadow">
                  <div className="md:w-1/3 bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-6 md:p-0 min-h-[150px]">
                    <BookOpen className="h-10 w-10 text-gray-400" />
                  </div>
                  <div className="p-6 md:w-2/3 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex gap-2 text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                        {blog.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white hover:text-brand-600 transition-colors">
                        <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-800/40">
                      <span>{blog.author}</span>
                      <span>{blog.published_at}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
