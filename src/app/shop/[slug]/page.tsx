'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mockCategories } from '../../../utils/mockData';
import { generatedProducts, generatedPlants, generatedRecipes } from '../../../utils/dataEngine';
import { useCart } from '../../../context/CartContext';
import { generateJsonLd } from '../../../utils/seo';
import {
  ArrowLeft,
  ChevronRight,
  ShoppingCart,
  Check,
  Leaf,
  Plus,
  Minus,
  Star,
  Truck,
  ShieldCheck,
  Utensils
} from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const product = generatedProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const category = mockCategories.find((c) => c.id === product.category_id);
  const linkedPlant = generatedPlants.find((p) => p.id === product.plant_id);
  const relatedRecipes = generatedRecipes.filter((r) => r.plant_ids && product.plant_id && r.plant_ids.includes(product.plant_id)).slice(0, 3);

  const handleAddToCart = () => {
    if (product.stock_count === 0) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const productJsonLd = generateJsonLd('Product', {
    id: product.id,
    name: product.name,
    images: product.image_urls,
    description: product.description,
    slug: product.slug,
    price: product.price,
    inStock: product.stock_count !== 0
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* JSON-LD injection (Milestone 3.1) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <Link
          href="/shop"
          className="inline-flex items-center text-sm font-semibold text-zinc-650 dark:text-zinc-355 hover:text-brand-650 dark:hover:text-brand-405"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Marketplace
        </Link>
        <div className="flex items-center space-x-2 text-xs text-zinc-400 dark:text-zinc-550">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/shop" className="hover:underline">Shop</Link>
          {category && (
            <>
              <ChevronRight className="h-3 w-3" />
              <Link href={`/shop?category=${category.slug}`} className="hover:underline">
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="h-3 w-3" />
          <span className="text-zinc-705 dark:text-zinc-305 font-medium">{product.name}</span>
        </div>
      </div>

      <div className="glass rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-8">
        {/* Product Image */}
        <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 shadow-sm">
          <img
            src={product.image_urls[0] || '/placeholder.jpg'}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
              {category?.name || 'SehatGrow'}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white mt-1">
              {product.name}
            </h1>
          </div>

          {/* Pricing & Stock Notices (Milestone 3.3) */}
          <div className="flex flex-wrap items-center gap-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
            <span className="text-3xl font-extrabold text-zinc-850 dark:text-white">Rs. {product.price}</span>
            {product.compare_at_price && (
              <span className="text-base text-zinc-405 line-through">Rs. {product.compare_at_price}</span>
            )}
            
            {product.stock_count === 0 ? (
              <span className="text-xs text-red-650 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/50 px-2.5 py-0.5 rounded-full border border-red-250 dark:border-red-900/30">
                Out of Stock / عارضی طور پر ختم
              </span>
            ) : product.stock_count && product.stock_count < 5 ? (
              <span className="text-xs text-amber-605 dark:text-amber-400 font-bold bg-amber-50 dark:bg-amber-950/50 px-2.5 py-0.5 rounded-full border border-amber-250 dark:border-amber-900/30">
                Only {product.stock_count} left in stock!
              </span>
            ) : (
              <span className="text-xs text-brand-600 dark:text-brand-405 font-bold bg-brand-50 dark:bg-brand-950/50 px-2.5 py-0.5 rounded-full">
                In Stock &bull; COD Available
              </span>
            )}
          </div>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {product.description}
          </p>

          {/* Connected Plant (Internal Link) */}
          {linkedPlant && (
            <div className="bg-brand-50 dark:bg-brand-950/30 p-4 rounded-2xl border border-brand-100 dark:border-brand-900/50 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-brand-600 p-2 rounded-xl text-white">
                  <Leaf className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-zinc-400 uppercase">Linked Care Profile</span>
                  <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    {linkedPlant.english_name} ({linkedPlant.urdu_name})
                  </span>
                </div>
              </div>
              <Link
                href={`/plants/${linkedPlant.slug}`}
                className="text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline shrink-0"
              >
                Read Sowing Guide &rarr;
              </Link>
            </div>
          )}

          {/* Quantity and Cart Buttons */}
          <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
            {product.stock_count !== 0 ? (
              <>
                <div className="flex items-center space-x-6">
                  <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Quantity</span>
                  <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-l-xl text-zinc-500"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 py-1 text-sm font-bold text-zinc-800 dark:text-zinc-200">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-r-xl text-zinc-500"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                    added
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/20'
                      : 'bg-brand-707 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 shadow-md shadow-brand-500/15'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="h-5 w-5" /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" /> Add to Shopping Cart
                    </>
                  )}
                </button>
              </>
            ) : (
              <button
                disabled
                className="w-full py-4 rounded-2xl font-bold bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-650 cursor-not-allowed flex items-center justify-center gap-2"
              >
                Temporarily Out of Stock / عارضی طور پر ختم
              </button>
            )}
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center space-x-2">
              <Truck className="h-4 w-4 text-brand-600" />
              <span>Ships across Pakistan in 2-4 days</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-4 w-4 text-brand-600" />
              <span>105% Organic & Certified Non-GMO</span>
            </div>
          </div>
        </div>
      </div>

      {/* Organic Growing Media & Kit Upsell Pairings (Milestone 4.3) */}
      <div className="glass rounded-3xl p-6 sm:p-8 mb-8 space-y-4">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 border-b border-zinc-100 dark:border-zinc-850 pb-2">
          <Leaf className="h-5 w-5 text-brand-650" /> Recommended Organic Growing Pairings
        </h3>
        <p className="text-xs text-zinc-500">Pairs perfectly with these high-yield growing mediums and organic liquid nutrients:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {generatedProducts.filter(p => p.id === 'prod-coco-peat-brick' || p.id === 'prod-hydro-nutrients').map((pairing) => (
            <div key={pairing.id} className="bg-zinc-50/50 dark:bg-zinc-900/30 border border-zinc-200/50 dark:border-zinc-800/80 p-4 rounded-2xl flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <img src={pairing.image_urls[0]} alt={pairing.name} className="h-12 w-12 rounded-xl object-cover shrink-0" />
                <div>
                  <span className="font-bold text-sm text-zinc-808 dark:text-zinc-208 block">{pairing.name}</span>
                  <span className="text-xs text-brand-600 font-bold">Rs. {pairing.price}</span>
                </div>
              </div>
              <Link
                href={`/shop/${pairing.slug}`}
                className="px-4 py-2 bg-brand-700 hover:bg-brand-800 text-white rounded-xl text-xs font-semibold shrink-0"
              >
                View Item
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Related Recipes section (Milestone 2.3) */}
      {relatedRecipes.length > 0 && (
        <div className="glass rounded-3xl p-6 sm:p-8 mb-8 space-y-4">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 border-b border-zinc-100 dark:border-zinc-850 pb-2">
            <Utensils className="h-5 w-5 text-brand-650" /> Healthy Recipes Using This Crop
          </h3>
          <p className="text-xs text-zinc-500">Traditional dishes and health preparations you can cook using your fresh harvest:</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedRecipes.map((recipe) => (
              <div key={recipe.id} className="bg-zinc-50/50 dark:bg-zinc-900/30 border border-zinc-200/50 dark:border-zinc-800/80 p-5 rounded-2xl flex flex-col justify-between h-full">
                <div>
                  <h4 className="font-bold text-sm text-zinc-808 dark:text-zinc-208">{recipe.name}</h4>
                  <p className="text-xs text-zinc-500 mt-2 line-clamp-2">{recipe.description}</p>
                </div>
                <Link
                  href={`/recipes/${recipe.slug}`}
                  className="text-xs font-bold text-brand-705 dark:text-brand-405 hover:underline mt-4 block text-right"
                >
                  View Cooking Guide &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Review Section */}
      <div className="glass rounded-3xl p-6 sm:p-8">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">Customer Reviews</h3>
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex text-amber-500">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">5.0 out of 5 stars (Based on 2 reviews)</span>
        </div>
        <div className="space-y-6">
          <div className="border-b border-zinc-200/50 dark:border-zinc-800/50 pb-4">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span className="font-bold text-zinc-700 dark:text-zinc-200">Zahid Ali (Karachi)</span>
              <span>7/12/2026</span>
            </div>
            <div className="flex text-amber-500 mb-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="text-sm text-zinc-655 dark:text-zinc-400">
              Very high germination rate. Planted these seeds in a cocopeat tray and almost all of them sprouted within 4 days. Highly recommended!
            </p>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span className="font-bold text-zinc-700 dark:text-zinc-200">Ayesha Bibi (Lahore)</span>
              <span>6/30/2026</span>
            </div>
            <div className="flex text-amber-500 mb-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="text-sm text-zinc-655 dark:text-zinc-400">
              Great quality. Packing was clean and waterproof. The sitemaps and instructions included inside are super helpful for beginners.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
