'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { generatedPlants, generatedProducts, generatedRecipes } from '../../utils/dataEngine';
import { mockBlogs, mockPlantNutrients, searchSynonyms } from '../../utils/mockData';
import { Search, Leaf, ShoppingBag, BookOpen, Utensils, Sparkles } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [results, setResults] = useState<{
    plants: typeof generatedPlants;
    products: typeof generatedProducts;
    blogs: typeof mockBlogs;
    recipes: typeof generatedRecipes;
    synonymMatch: string | null;
  }>({ plants: [], products: [], blogs: [], recipes: [], synonymMatch: null });

  useEffect(() => {
    setSearchQuery(queryParam);
    performSearch(queryParam);
  }, [queryParam]);

  const performSearch = (q: string) => {
    if (!q.trim()) {
      setResults({ plants: [], products: [], blogs: [], recipes: [], synonymMatch: null });
      return;
    }

    const cleanQ = q.trim().toLowerCase();

    // 1. Synonym matching check (e.g. "palak" -> "spinach-palak")
    let synonymSlug: string | null = null;
    if (searchSynonyms[cleanQ]) {
      synonymSlug = searchSynonyms[cleanQ];
    }

    // 2. Nutrient-based search check (e.g. searching "iron" or "vitamin c")
    const isNutrientSearch = ['iron', 'calcium', 'zinc', 'magnesium', 'vitamin a', 'vitamin c', 'vitamin k', 'folate'].some(
      (nut) => cleanQ.includes(nut)
    );

    let nutrientPlantSlugs: string[] = [];
    if (isNutrientSearch) {
      const matchingNutrients = mockPlantNutrients.filter(
        (n) =>
          n.nutrient_slug.toLowerCase().includes(cleanQ) ||
          n.nutrient_type.toLowerCase().includes(cleanQ) ||
          cleanQ.includes(n.nutrient_slug.split('-')[1])
      );
      nutrientPlantSlugs = matchingNutrients.map((n) => n.plant_slug);
    }

    // 3. Month & Method Search Recognition (Priority 7)
    const monthsList = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
    const isMonthSearch = monthsList.includes(cleanQ);

    const isHydroSearch = cleanQ.includes('hydro');
    const isMicroSearch = cleanQ.includes('microgreen') || cleanQ.includes('sprout');

    // 4. Filter plants
    const matchedPlants = generatedPlants.filter((plant) => {
      const isSynonymPlant = plant.slug === synonymSlug;
      const isNutrientPlant = nutrientPlantSlugs.includes(plant.slug);

      const matchesMonth = isMonthSearch && plant.growing_calendar.sowing_months.some(
        (m) => m.toLowerCase().includes(cleanQ) || m.toLowerCase().includes('year-round')
      );
      
      const matchesMethod = (isHydroSearch && plant.hydroponics) || (isMicroSearch && plant.microgreen);

      const matchesText =
        plant.english_name.toLowerCase().includes(cleanQ) ||
        plant.urdu_name.includes(q) ||
        plant.roman_urdu.toLowerCase().includes(cleanQ) ||
        plant.scientific_name.toLowerCase().includes(cleanQ) ||
        plant.pakistani_common_name.toLowerCase().includes(cleanQ) ||
        plant.description.toLowerCase().includes(cleanQ) ||
        plant.nutrition.toLowerCase().includes(cleanQ);

      return isSynonymPlant || isNutrientPlant || matchesMonth || matchesMethod || matchesText;
    });

    // 5. Filter products
    const matchedProducts = generatedProducts.filter((product) => {
      const matchesText =
        product.name.toLowerCase().includes(cleanQ) ||
        product.description.toLowerCase().includes(cleanQ);

      const isLinkedNutrientProduct = product.plant_id && matchedPlants.some((p) => p.id === product.plant_id);

      return matchesText || isLinkedNutrientProduct;
    });

    // 6. Filter recipes
    const matchedRecipes = generatedRecipes.filter((recipe) => {
      const matchesText =
        recipe.name.toLowerCase().includes(cleanQ) ||
        recipe.description.toLowerCase().includes(cleanQ) ||
        recipe.ingredients.some((ing) => ing.toLowerCase().includes(cleanQ)) ||
        (recipe.nutrient_richness && recipe.nutrient_richness.some((nut) => nut.toLowerCase().includes(cleanQ)));

      const isLinkedPlantRecipe = recipe.plant_ids && recipe.plant_ids.some((id) => matchedPlants.some((p) => p.id === id));

      return matchesText || isLinkedPlantRecipe;
    });

    // 7. Filter blogs
    const matchedBlogs = mockBlogs.filter((blog) => {
      const matchesText =
        blog.title.toLowerCase().includes(cleanQ) ||
        blog.content.toLowerCase().includes(cleanQ);

      return matchesText;
    });

    setResults({
      plants: matchedPlants,
      products: matchedProducts,
      blogs: matchedBlogs,
      recipes: matchedRecipes,
      synonymMatch: synonymSlug,
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(searchQuery);
  };

  const totalResults = results.plants.length + results.products.length + results.blogs.length + results.recipes.length;

  return (
    <div className="space-y-8">
      {/* Search Input Bar */}
      <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto glass p-3 rounded-2xl flex items-center shadow-sm">
        <input
          type="text"
          placeholder="Search Palak, Methi, Iron, Hydroponics, January, Shorba..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 text-sm bg-transparent outline-none text-zinc-808 dark:text-zinc-100 placeholder-zinc-400"
        />
        <button
          type="submit"
          className="bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 shrink-0"
        >
          <Search className="h-4 w-4" /> Search
        </button>
      </form>

      {/* Synonym Suggestion Banner */}
      {results.synonymMatch && (
        <div className="max-w-2xl mx-auto bg-brand-50 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-900/50 p-4 rounded-2xl flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand-600" />
            <span className="text-zinc-700 dark:text-zinc-300">
              Urdu / Roman Urdu synonym matched: <strong>{searchQuery}</strong>
            </span>
          </div>
          <Link
            href={`/plants/${results.synonymMatch}`}
            className="font-bold text-brand-700 dark:text-brand-400 hover:underline"
          >
            Go directly to Plant Guide &rarr;
          </Link>
        </div>
      )}

      {/* Results sections */}
      {totalResults > 0 ? (
        <div className="space-y-12">
          {/* Plants section */}
          {results.plants.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-zinc-805 dark:text-white flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-850 pb-2">
                <Leaf className="h-5 w-5 text-brand-650" /> Plant Encyclopedia matches ({results.plants.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {results.plants.map((plant) => (
                  <div key={plant.id} className="glass p-5 rounded-3xl flex flex-col justify-between h-full hover:scale-[1.01] transition-transform">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 italic">{plant.scientific_name}</span>
                      <h3 className="text-base font-bold text-zinc-900 dark:text-white mt-1">
                        {plant.english_name} ({plant.urdu_name})
                      </h3>
                      <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-2 line-clamp-2">{plant.description}</p>
                    </div>
                    <Link
                      href={`/plants/${plant.slug}`}
                      className="text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline mt-4 block text-right"
                    >
                      View Growing Guide &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Products section */}
          {results.products.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-zinc-805 dark:text-white flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-850 pb-2">
                <ShoppingBag className="h-5 w-5 text-brand-655" /> Seed & Gear Shop matches ({results.products.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {results.products.map((prod) => (
                  <div key={prod.id} className="glass p-5 rounded-3xl flex flex-col justify-between h-full hover:scale-[1.01] transition-transform">
                    <div className="flex gap-3">
                      <img src={prod.image_urls[0]} alt={prod.name} className="h-12 w-12 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-white truncate">{prod.name}</h3>
                        <span className="block text-xs text-brand-600 font-bold mt-1">Rs. {prod.price}</span>
                      </div>
                    </div>
                    <Link
                      href={`/shop/${prod.slug}`}
                      className="text-xs font-bold text-brand-700 dark:text-brand-405 hover:underline mt-4 block text-right"
                    >
                      View Details &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recipes section */}
          {results.recipes.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-zinc-805 dark:text-white flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-850 pb-2">
                <Utensils className="h-5 w-5 text-brand-650" /> Healthy Cooking & Recipes ({results.recipes.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {results.recipes.map((recipe) => (
                  <div key={recipe.id} className="glass p-5 rounded-3xl flex flex-col justify-between h-full hover:scale-[1.01] transition-transform">
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white">{recipe.name}</h3>
                      <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-2 line-clamp-2">{recipe.description}</p>
                    </div>
                    <Link
                      href={`/recipes/${recipe.slug}`}
                      className="text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline mt-4 block text-right"
                    >
                      View Cooking steps &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Blogs section */}
          {results.blogs.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-zinc-805 dark:text-white flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-850 pb-2">
                <BookOpen className="h-5 w-5 text-brand-650" /> Growing Tips & Articles ({results.blogs.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.blogs.map((blog) => (
                  <div key={blog.id} className="glass p-5 rounded-3xl flex flex-col justify-between h-full hover:scale-[1.01] transition-transform">
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white">{blog.title}</h3>
                      <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-2 line-clamp-2">{blog.content}</p>
                    </div>
                    <Link
                      href={`/blog/${blog.slug}`}
                      className="text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline mt-4 block text-right"
                    >
                      Read Article &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        searchQuery && (
          <div className="text-center py-16 max-w-sm mx-auto glass rounded-3xl">
            <Search className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-zinc-855 dark:text-zinc-200">No matches found</h3>
            <p className="text-xs text-zinc-500 mt-2">
              Try checking spelling, or search for nutrients (e.g. <strong>Iron</strong>), months (e.g. <strong>September</strong>), methods (e.g. <strong>Hydroponics</strong>) or recipes (e.g. <strong>Shorba</strong>).
            </p>
          </div>
        )
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Intelligent Search Engine
        </h1>
        <p className="text-xs sm:text-sm text-zinc-505 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Understand English, Urdu (پالک), Roman Urdu, Scientific Names, nutrients, months, methods and recipes.
        </p>
      </div>

      <Suspense fallback={
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-605 mx-auto"></div>
          <p className="text-xs text-zinc-555 mt-4">Initializing search index...</p>
        </div>
      }>
        <SearchContent />
      </Suspense>
    </div>
  );
}
