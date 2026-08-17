'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { mockPlants, mockProducts, mockPlantNutrients, mockVitamins, mockMinerals } from '../../utils/mockData';
import { Heart, Shield, ShoppingBag, Leaf, Sparkles, AlertCircle, Bookmark } from 'lucide-react';

export default function NutritionPage() {
  const [selectedNutrientId, setSelectedNutrientId] = useState('min-iron');

  // Combine vitamins and minerals for selection
  const allNutrients = [
    ...mockMinerals.map((m) => ({ id: m.id, name: m.name, description: m.description, recommended: m.daily_recommended_intake, type: 'Mineral' })),
    ...mockVitamins.map((v) => ({ id: v.id, name: v.name, description: v.description, recommended: v.daily_recommended_intake, type: 'Vitamin' }))
  ];

  const activeNutrient = allNutrients.find((n) => n.id === selectedNutrientId)!;

  // Find plants rich in this nutrient
  const richPlantMappings = mockPlantNutrients.filter((n) => n.nutrient_slug === selectedNutrientId);
  const richPlants = richPlantMappings.map((mapping) => {
    const plant = mockPlants.find((p) => p.slug === mapping.plant_slug)!;
    return {
      plant,
      amount: mapping.amount_per_100g,
      dv: mapping.daily_value_percentage
    };
  });

  // Find matching seeds/products
  const relatedProducts = mockProducts.filter((prod) => {
    return prod.plant_id && richPlants.some((rp) => rp.plant.id === prod.plant_id);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 relative">
      <div className="glow-bg bg-brand-500/5 top-10 left-10" />

      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white">
          Nutritional Food & Plants Directory
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Discover foods and crops rich in vital vitamins and minerals to address nutritional needs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nutrient Selectors */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl">
            <h2 className="text-sm font-bold text-zinc-800 dark:text-white uppercase tracking-wider mb-4">
              Select Nutrient
            </h2>
            <div className="flex flex-col space-y-2">
              {allNutrients.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setSelectedNutrientId(n.id)}
                  className={`text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedNutrientId === n.id
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-zinc-650 dark:text-zinc-350 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <span className="block">{n.name}</span>
                  <span className={`text-[9px] font-bold ${selectedNutrientId === n.id ? 'text-brand-200' : 'text-zinc-400'}`}>
                    {n.type}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Nutrient Info Panel */}
        <div className="lg:col-span-3 space-y-8">
          {/* Nutrient Educational Card */}
          <div className="glass rounded-3xl p-6 sm:p-8 space-y-4">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-brand-100 dark:bg-brand-950 text-brand-800 dark:text-brand-400 uppercase">
              Nutrient Focus: {activeNutrient.type}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mt-1">
              {activeNutrient.name}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {activeNutrient.description}
            </p>
            <div className="border-t border-zinc-100 dark:border-zinc-850 pt-4 flex items-center justify-between text-xs text-zinc-500 font-bold">
              <span>DAILY RECOMMENDED INTAKE:</span>
              <span className="text-brand-600 dark:text-brand-405">{activeNutrient.recommended}</span>
            </div>
          </div>

          {/* Plant Foods Rich in Nutrient */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 border-b border-zinc-100 dark:border-zinc-850 pb-2">
              <Leaf className="h-5 w-5 text-brand-650" /> High-{activeNutrient.name.split(' ')[0]} Plants & Herbs
            </h3>
            {richPlants.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {richPlants.map(({ plant, amount, dv }) => (
                  <div key={plant.id} className="glass p-6 rounded-3xl flex justify-between items-center gap-4 hover:scale-[1.01] transition-transform">
                    <div>
                      <span className="block text-[10px] text-zinc-400 font-bold uppercase italic">{plant.scientific_name}</span>
                      <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200">{plant.english_name} ({plant.urdu_name})</span>
                      <span className="block text-xs text-zinc-500 mt-2 line-clamp-2">{plant.description}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-extrabold text-emerald-600 dark:text-emerald-450 text-base">{amount}</span>
                      <span className="text-[10px] text-zinc-400">per 100g ({dv}% DV)</span>
                      <Link
                        href={`/plants/${plant.slug}`}
                        className="block text-[10px] font-bold text-brand-700 dark:text-brand-400 hover:underline mt-2"
                      >
                        Grow Guide &rarr;
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-500">No plant data cached for this nutrient.</p>
            )}
          </div>

          {/* Related Seed Products */}
          {relatedProducts.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 border-b border-zinc-105 dark:border-zinc-850 pb-2">
                <ShoppingBag className="h-5 w-5 text-brand-650" /> Grow Your Own {activeNutrient.name.split(' ')[0]} Rich Crops
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProducts.map((prod) => (
                  <div key={prod.id} className="glass p-4 rounded-3xl flex flex-col justify-between h-full">
                    <div className="flex gap-3">
                      <img src={prod.image_urls[0]} alt={prod.name} className="h-10 w-10 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate">{prod.name}</span>
                        <span className="block text-[10px] text-brand-600 font-bold">Rs. {prod.price}</span>
                      </div>
                    </div>
                    <Link
                      href={`/shop/${prod.slug}`}
                      className="text-[10px] font-bold text-brand-700 dark:text-brand-400 hover:underline mt-3 block text-right"
                    >
                      Buy Seeds &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
