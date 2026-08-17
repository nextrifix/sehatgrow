'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { generatedRecipes } from '../../utils/dataEngine';
import { Utensils, Search, Clock, ShieldCheck, Heart } from 'lucide-react';

export default function RecipesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRecipes = generatedRecipes.filter((recipe) => {
    const cleanQ = searchQuery.toLowerCase().trim();
    if (!cleanQ) return true;

    return (
      recipe.name.toLowerCase().includes(cleanQ) ||
      recipe.description.toLowerCase().includes(cleanQ) ||
      recipe.ingredients.some((ing) => ing.toLowerCase().includes(cleanQ)) ||
      (recipe.nutrient_richness && recipe.nutrient_richness.some((nut) => nut.toLowerCase().includes(cleanQ)))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 relative">
      <div className="glow-bg bg-brand-500/5 top-20 left-10" />

      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white">
          Traditional Pakistani Recipes & Culinary Nutrition
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Discover how to cook organic, nutrient-dense home-grown crops using traditional Punjabi, Sindhi, and Unani methods.
        </p>
      </div>

      {/* Search Input */}
      <div className="max-w-md mx-auto relative">
        <input
          type="text"
          placeholder="Search recipes, ingredients (e.g. Palak, Shorba)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 pl-10 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-808 dark:text-zinc-208 focus:outline-none"
        />
        <Search className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-400" />
      </div>

      {/* Grid listing */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-800 dark:text-white border-b border-zinc-100 dark:border-zinc-850 pb-2">
          All Recipes ({filteredRecipes.length})
        </h2>

        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <div key={recipe.id} className="glass p-5 rounded-3xl flex flex-col justify-between h-full hover:scale-[1.01] transition-transform">
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-zinc-400 uppercase mb-2">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-brand-600" /> {recipe.prep_time} mins</span>
                    <span className="bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-400 px-2 py-0.5 rounded">
                      Desi Culinary
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-909 dark:text-white">
                    {recipe.name}
                  </h3>
                  <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
                    {recipe.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {recipe.nutrient_richness && recipe.nutrient_richness.map((nut) => (
                      <span key={nut} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400">
                        <Heart className="h-3 w-3" /> Rich in {nut}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex justify-between items-center border-t border-zinc-100 dark:border-zinc-850 pt-4">
                  <span className="text-[10px] text-zinc-400 font-bold uppercase">Pakistani Kitchen</span>
                  <Link
                    href={`/recipes/${recipe.slug}`}
                    className="text-xs font-bold text-brand-700 dark:text-brand-405 hover:underline"
                  >
                    View Recipe Details &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass text-center py-16 max-w-sm mx-auto">
            <Utensils className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
            <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">No Recipes Found</h3>
            <p className="text-xs text-zinc-500 mt-2">
              Try search keywords like <strong>Shorba</strong>, <strong>Raita</strong>, or <strong>Chatni</strong>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
