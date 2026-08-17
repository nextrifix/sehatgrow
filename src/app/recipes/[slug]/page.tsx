import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generatedRecipes, generatedProducts, generatedPlants } from '../../../utils/dataEngine';
import { ArrowLeft, ChevronRight, Clock, Heart, BookOpen, ShoppingBag, Sparkles } from 'lucide-react';
import { generateSeoMetadata } from '../../../utils/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const recipe = generatedRecipes.find((r) => r.slug === slug);
  if (!recipe) return {};

  return generateSeoMetadata({
    title: `${recipe.name} - Traditional Recipe`,
    description: recipe.description,
    slug: `recipes/${slug}`,
    imageUrl: recipe.image_url || undefined
  });
}

export default async function RecipeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const recipe = generatedRecipes.find((r) => r.slug === slug);

  if (!recipe) {
    notFound();
  }

  // Resolve linked plant and seeds
  const linkedPlantId = recipe.plant_ids?.[0] || null;
  const linkedPlant = generatedPlants.find((p) => p.id === linkedPlantId);
  const relatedProduct = generatedProducts.find((p) => p.plant_id === linkedPlantId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <Link
          href="/recipes"
          className="inline-flex items-center text-sm font-semibold text-zinc-650 dark:text-zinc-350 hover:text-brand-605 dark:hover:text-brand-405"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Recipes
        </Link>
        <div className="flex items-center space-x-2 text-xs text-zinc-400 dark:text-zinc-550">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/recipes" className="hover:underline">Recipes</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-zinc-707 dark:text-zinc-350 font-medium truncate max-w-[200px]">{recipe.name}</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Ingredients & Instructions */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase">
              <Clock className="h-4 w-4 text-brand-600" /> Prep: {recipe.prep_time} mins
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">
              {recipe.name}
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {recipe.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {recipe.nutrient_richness && recipe.nutrient_richness.map((nut) => (
                <span key={nut} className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400">
                  <Heart className="h-3.5 w-3.5" /> High in {nut}
                </span>
              ))}
            </div>
          </div>

          {/* Ingredients list */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-4 border-b pb-2">
              <Sparkles className="h-5 w-5 text-amber-500" /> Required Ingredients
            </h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex items-center text-sm text-zinc-700 dark:text-zinc-300">
                  <span className="h-2 w-2 rounded-full bg-brand-600 mr-3 shrink-0" />
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cooking Instructions */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-4 border-b pb-2">
              <BookOpen className="h-5 w-5 text-brand-650" /> Step-by-Step Instructions
            </h2>
            <ol className="space-y-4">
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="flex items-start text-sm text-zinc-700 dark:text-zinc-300">
                  <span className="h-6 w-6 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-400 flex items-center justify-center font-bold text-xs mr-3 shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Right Side: Linked Plant & Seed Products */}
        <div className="space-y-8">
          {/* Linked Plant guide */}
          {linkedPlant && (
            <div className="glass rounded-3xl p-6 space-y-4">
              <h3 className="text-base font-bold text-zinc-900 dark:text-white border-b pb-2">
                Primary Crop Profile
              </h3>
              <p className="text-xs text-zinc-500">
                Learn how to plant, water, and grow this ingredient organically at home.
              </p>
              <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80">
                <span className="block text-[10px] font-bold text-zinc-400 uppercase">{linkedPlant.scientific_name}</span>
                <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200 block mt-1">
                  {linkedPlant.english_name} ({linkedPlant.urdu_name})
                </span>
                <Link
                  href={`/plants/${linkedPlant.slug}`}
                  className="inline-block mt-3 text-xs font-bold text-brand-705 dark:text-brand-405 hover:underline"
                >
                  View Growing Guide &rarr;
                </Link>
              </div>
            </div>
          )}

          {/* Related Seed product */}
          {relatedProduct && (
            <div className="glass rounded-3xl p-6 space-y-4">
              <h3 className="text-base font-bold text-zinc-905 dark:text-white border-b pb-2 flex items-center gap-1.5">
                <ShoppingBag className="h-4.5 w-4.5 text-brand-650" /> Get Sowing Seeds
              </h3>
              <p className="text-xs text-zinc-550">
                Start growing this ingredient in your kitchen garden or balcony container.
              </p>
              <Link
                href={`/shop/${relatedProduct.slug}`}
                className="flex items-center space-x-3 p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/50 hover:border-brand-500/50 transition-all group"
              >
                <img
                  src={relatedProduct.image_urls[0]}
                  alt={relatedProduct.name}
                  className="h-12 w-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-zinc-808 dark:text-zinc-208 truncate group-hover:text-brand-650 transition-colors">
                    {relatedProduct.name}
                  </span>
                  <span className="block text-xs text-brand-600 dark:text-brand-405 font-bold">
                    Rs. {relatedProduct.price}
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
