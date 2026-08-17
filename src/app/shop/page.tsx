'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { mockCategories } from '../../utils/mockData';
import { generatedProducts } from '../../utils/dataEngine';
import { Search, ShoppingBag, SlidersHorizontal, Eye } from 'lucide-react';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  // Filter products
  const filteredProducts = generatedProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase());

    // Map Category Slug to Product Category Reference
    let matchesCategory = selectedCategory === 'All';
    if (!matchesCategory) {
      const categoryObj = mockCategories.find((cat) => cat.slug === selectedCategory);
      matchesCategory = product.category_id === categoryObj?.id;
    }

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filters */}
      <div className="space-y-6">
        <div className="glass p-6 rounded-3xl">
          <h2 className="text-base font-bold text-zinc-800 dark:text-white flex items-center gap-2 mb-4">
            <SlidersHorizontal className="h-4 w-4 text-brand-600" /> Filter by Category
          </h2>
          <div className="flex flex-col space-y-2">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === 'All'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-zinc-655 dark:text-zinc-355 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              All Products
            </button>
            {mockCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat.slug
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-zinc-655 dark:text-zinc-355 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid Area */}
      <div className="lg:col-span-3 space-y-6">
        {/* Search bar */}
        <div className="glass p-4 rounded-2xl flex items-center">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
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
                        Sale
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <span className="block text-[9px] font-bold text-zinc-400 dark:text-zinc-555 uppercase tracking-wider mb-1">
                      {mockCategories.find((cat) => cat.id === product.category_id)?.name || 'General'}
                    </span>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white line-clamp-2 group-hover:text-brand-605 dark:group-hover:text-brand-450 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-405 mt-2 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-zinc-105 dark:border-zinc-800/80 mt-2 flex justify-between items-center">
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-base font-extrabold text-zinc-850 dark:text-white">Rs. {product.price}</span>
                    {product.compare_at_price && (
                      <span className="text-xs text-zinc-405 line-through">Rs. {product.compare_at_price}</span>
                    )}
                  </div>
                  <Link
                    href={`/shop/${product.slug}`}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-505 transition-colors flex items-center gap-1.5"
                  >
                    <Eye className="h-3.5 w-3.5" /> Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass text-center py-16 rounded-3xl max-w-sm mx-auto">
            <ShoppingBag className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No Products Found</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
              We couldn't find any products in this category matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="glow-bg bg-earth-500/5 top-10 right-10" />

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white">
          SehatGrow Marketplace
        </h1>
        <p className="text-sm sm:text-base text-zinc-505 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Pesticide-free seeds, nutrient solutions, soil setups, and complete growing accessories.
        </p>
      </div>

      <Suspense fallback={
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mx-auto"></div>
          <p className="text-sm text-zinc-500 mt-4">Loading Marketplace...</p>
        </div>
      }>
        <ShopContent />
      </Suspense>
    </div>
  );
}
