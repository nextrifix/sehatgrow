import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generatedPlants, generatedProducts } from '../../../utils/dataEngine';
import { mockPlantNutrients, mockVitamins, mockMinerals, mockDiseases, mockPests } from '../../../utils/mockData';
import { ShieldAlert, Shield } from 'lucide-react';
import {
  Thermometer,
  Sun,
  Droplets,
  Calendar,
  Layers,
  Heart,
  AlertTriangle,
  BookOpen,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  ShoppingBag,
  Info,
  Scale
} from 'lucide-react';
import { generateSeoMetadata, generateJsonLd } from '../../../utils/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const plant = generatedPlants.find((p) => p.slug === slug);
  if (!plant) return {};

  return generateSeoMetadata({
    title: `${plant.english_name} (${plant.urdu_name}) Care & Growing Guide`,
    description: plant.description,
    slug: `plants/${slug}`,
    imageUrl: plant.image_url || undefined,
  });
}

export default async function PlantDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const plant = generatedPlants.find((p) => p.slug === slug);

  if (!plant) {
    notFound();
  }

  // Find related products
  const relatedProducts = generatedProducts.filter((p) => p.plant_id === plant.id);

  // Find related diseases & pests (Milestone 2.3)
  const diseases = mockDiseases.filter((d) => d.plant_slugs.includes(plant.slug));
  const pests = mockPests.filter((p) => p.plant_slugs.includes(plant.slug));

  // Find specific nutrient breakdown values
  const plantNutrients = mockPlantNutrients
    .filter((n) => n.plant_slug === plant.slug)
    .map((n) => {
      let name = '';
      if (n.nutrient_type === 'vitamin') {
        name = mockVitamins.find((v) => v.id === n.nutrient_slug)?.name || '';
      } else {
        name = mockMinerals.find((m) => m.id === n.nutrient_slug)?.name || '';
      }
      return { name, value: n.amount_per_100g, dv: n.daily_value_percentage };
    });

  const jsonLd = generateJsonLd('FAQPage', { faqs: plant.faqs });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* JSON-LD injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <Link
          href="/plants"
          className="inline-flex items-center text-sm font-semibold text-zinc-650 dark:text-zinc-350 hover:text-brand-600 dark:hover:text-brand-400"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Encyclopedia
        </Link>
        <div className="flex items-center space-x-2 text-xs text-zinc-400 dark:text-zinc-550">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/plants" className="hover:underline">Encyclopedia</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-zinc-700 dark:text-zinc-350 font-medium">{plant.english_name}</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="glass rounded-3xl p-6 sm:p-8 mb-8 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center border border-zinc-200/50 dark:border-zinc-800/80">
        <div className="lg:col-span-2 relative aspect-video lg:aspect-square w-full rounded-2xl overflow-hidden shadow-sm">
          <img
            src={plant.image_url || '/placeholder.jpg'}
            alt={plant.english_name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-3 space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-brand-100 dark:bg-brand-950 text-brand-800 dark:text-brand-400 uppercase">
              Difficulty: {plant.growing_difficulty}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-earth-100 dark:bg-earth-950 text-earth-800 dark:text-earth-400 uppercase">
              Time: {plant.growing_time}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 uppercase">
              {plant.summer_winter} Sowing
            </span>
          </div>
          <div>
            <span className="text-xs text-zinc-450 dark:text-zinc-500 font-semibold uppercase tracking-wider block">
              {plant.family} &bull; {plant.scientific_name}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-905 dark:text-white mt-1">
              {plant.english_name}{' '}
              <span className="text-brand-605 dark:text-brand-400 block sm:inline mt-1 sm:mt-0 font-medium text-2xl sm:text-3xl">
                ({plant.urdu_name} / {plant.roman_urdu})
              </span>
            </h1>
            {/* Trust Badge (Milestone 2.2) */}
            <div className="flex items-center gap-1.5 mt-2 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-400 px-3 py-1 rounded-xl text-xs font-semibold w-fit border border-emerald-250 dark:border-emerald-900/30 shadow-sm">
              <Shield className="h-4 w-4 text-emerald-600 shrink-0" /> Verified & Peer-Reviewed by SehatGrow Advisory Board
            </div>
          </div>
          <p className="text-sm sm:text-base text-zinc-650 dark:text-zinc-450 leading-relaxed">
            {plant.description}
          </p>

          {/* Local Market Prices & Availability Info Banner */}
          <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="block text-[10px] font-bold text-zinc-400 uppercase">Est. Local Price (Pakistan)</span>
              <span className="font-bold text-zinc-800 dark:text-zinc-200 text-sm">{plant.local_price_range}</span>
            </div>
            <div>
              <span className="block text-[10px] font-bold text-zinc-400 uppercase">Market Availability</span>
              <span className="font-bold text-zinc-800 dark:text-zinc-200 text-sm">{plant.market_availability}</span>
            </div>
          </div>

          {/* Quick Care Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
            <div className="bg-white dark:bg-zinc-900/50 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 text-center">
              <Thermometer className="h-5 w-5 text-brand-660 mx-auto mb-1" />
              <span className="block text-[10px] font-bold text-zinc-400 uppercase">Temp</span>
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{plant.temperature}</span>
            </div>
            <div className="bg-white dark:bg-zinc-900/50 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 text-center">
              <Sun className="h-5 w-5 text-amber-500 mx-auto mb-1" />
              <span className="block text-[10px] font-bold text-zinc-400 uppercase">Sun</span>
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{plant.sunlight}</span>
            </div>
            <div className="bg-white dark:bg-zinc-900/50 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 text-center">
              <Droplets className="h-5 w-5 text-sky-505 mx-auto mb-1" />
              <span className="block text-[10px] font-bold text-zinc-400 uppercase">Water</span>
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{plant.water}</span>
            </div>
            <div className="bg-white dark:bg-zinc-900/50 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 text-center">
              <Calendar className="h-5 w-5 text-earth-600 mx-auto mb-1" />
              <span className="block text-[10px] font-bold text-zinc-400 uppercase">Method</span>
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {plant.hydroponics ? 'Hydro' : plant.microgreen ? 'Microgreen' : 'Soil'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust & Safety: Dual-Language Medical Disclaimer (Bilingual) */}
      <div className="bg-amber-50/20 dark:bg-amber-950/20 border border-amber-250 dark:border-amber-900/50 rounded-3xl p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
        <div className="space-y-2">
          <h3 className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1.5 uppercase tracking-wider">
            <AlertTriangle className="h-4.5 w-4.5" /> Medical Disclaimer (English)
          </h3>
          <p className="text-zinc-600 dark:text-zinc-450 leading-relaxed text-xs">
            This profile is for educational and informational purposes only. Traditional herbal uses and nutritional properties are not substitutes for professional medical advice, diagnosis, or treatment. Always consult a physician before using any plant medicinally.
          </p>
        </div>
        <div className="space-y-2 text-right border-t md:border-t-0 md:border-l border-zinc-200 dark:border-zinc-800 pt-4 md:pt-0 md:pl-6" dir="rtl">
          <h3 className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1.5 justify-end uppercase tracking-wider">
            <AlertTriangle className="h-4.5 w-4.5" /> طبی دستبرداری (Urdu)
          </h3>
          <p className="text-zinc-600 dark:text-zinc-450 leading-relaxed text-xs">
            یہ معلومات صرف تعلیمی مقاصد کے لیے ہیں۔ روایتی جڑی بوٹیوں کے استعمال اور غذائی فوائد کو پیشہ ورانہ طبی مشورے، تشخیص، یا علاج کا متبادل نہیں سمجھا جانا چاہیے۔ کسی بھی پودے کو دوا کے طور پر استعمال کرنے سے پہلے ہمیشہ اپنے ڈاکٹر سے رجوع کریں۔
          </p>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-8">
          {/* Climate & Sowing Suitability */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-brand-650" /> Pakistani Sowing & Province Suitability
            </h2>
            <p className="text-sm text-zinc-550 dark:text-zinc-400 leading-relaxed mb-6">
              {plant.pakistani_climate}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80">
                <span className="block text-[10px] font-bold text-zinc-450 uppercase tracking-wider mb-2">
                  Suitable Provinces
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {plant.province_suitability.map((p) => (
                    <span key={p} className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white dark:bg-zinc-900 shadow-sm text-zinc-700 dark:text-zinc-300">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80">
                <span className="block text-[10px] font-bold text-zinc-450 uppercase tracking-wider mb-2">
                  Best Sowing Months
                </span>
                <div className="flex flex-wrap gap-1">
                  {plant.growing_calendar.sowing_months.map((m) => (
                    <span key={m} className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-400">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80">
                <span className="block text-[10px] font-bold text-zinc-450 uppercase tracking-wider mb-2">
                  Best Harvesting Months
                </span>
                <div className="flex flex-wrap gap-1">
                  {plant.growing_calendar.harvest_months.map((m) => (
                    <span key={m} className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Plant Knowledge Graph & Evidence */}
          <div className="glass rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-2">
              <Heart className="h-5 w-5 text-brand-650" /> Traditional Uses vs. Scientific Evidence
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-brand-50/20 dark:bg-brand-950/20 border border-brand-100 dark:border-brand-900/40 p-5 rounded-2xl space-y-2">
                <h4 className="text-sm font-bold text-brand-800 dark:text-brand-405 uppercase tracking-wider">
                  Traditional Uses (Unani / Folk)
                </h4>
                <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed">
                  {plant.traditional_uses}
                </p>
              </div>

              <div className="bg-emerald-50/20 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 p-5 rounded-2xl space-y-2">
                <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-405 uppercase tracking-wider">
                  Scientific Evidence
                </h4>
                <p className="text-xs text-zinc-655 dark:text-zinc-400 leading-relaxed">
                  {plant.scientific_evidence}
                </p>
              </div>
            </div>
          </div>

          {/* Cultivation Guides */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-6">
              <Layers className="h-5 w-5 text-brand-650" /> Growing Instructions & Methods
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-655 dark:text-zinc-400">
              <div className="border border-zinc-200/50 dark:border-zinc-800/80 p-4 rounded-2xl">
                <span className="font-bold text-zinc-800 dark:text-white block mb-1">Microgreen / Sprouting</span>
                <p className="text-xs leading-relaxed">
                  {plant.microgreen ? 'Highly suited for microgreens. Ready in 7-12 days using shallow soil trays or paper media.' : 'Not commonly grown as microgreens.'}
                </p>
              </div>
              <div className="border border-zinc-200/50 dark:border-zinc-800/80 p-4 rounded-2xl">
                <span className="font-bold text-zinc-800 dark:text-white block mb-1">Hydroponics Suitability</span>
                <p className="text-xs leading-relaxed">
                  {plant.hydroponics ? 'Excellent for hydroponic Kratky or NFT channels. Use balanced NPK solutions with a pH of 5.5-6.5.' : 'Requires soil/media substrate, not recommended for liquid-only hydroponics.'}
                </p>
              </div>
              <div className="border border-zinc-200/50 dark:border-zinc-800/80 p-4 rounded-2xl">
                <span className="font-bold text-zinc-800 dark:text-white block mb-1">Harvesting & Trimming</span>
                <p className="text-xs leading-relaxed">{plant.harvest}</p>
              </div>
              <div className="border border-zinc-200/50 dark:border-zinc-800/80 p-4 rounded-2xl">
                <span className="font-bold text-zinc-800 dark:text-white block mb-1">Storage Guidelines</span>
                <p className="text-xs leading-relaxed">{plant.storage}</p>
              </div>
            </div>
          </div>

          {/* Pests & Diseases Catalog (Milestone 2.3) */}
          {(diseases.length > 0 || pests.length > 0) && (
            <div className="glass rounded-3xl p-6 sm:p-8 space-y-6 border border-zinc-200/50 dark:border-zinc-800/80">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-2">
                <ShieldAlert className="h-5 w-5 text-red-500" /> Organic Pest & Disease Management
              </h2>
              
              <div className="space-y-6">
                {diseases.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-205 uppercase tracking-wide border-b border-zinc-100 dark:border-zinc-850 pb-1">
                      Common Diseases
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                      {diseases.map((dis) => (
                        <div key={dis.id} className="bg-red-50/10 dark:bg-red-950/10 border border-red-200/50 dark:border-red-900/30 p-5 rounded-2xl space-y-2">
                          <h4 className="text-sm font-bold text-red-800 dark:text-red-400">{dis.name}</h4>
                          <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed">
                            <strong>Symptoms:</strong> {dis.symptoms}
                          </p>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">
                            <strong>Organic Treatments:</strong>
                            <ul className="list-disc pl-4 mt-1 space-y-1">
                              {dis.organic_treatments.map((t, idx) => (
                                <li key={idx}>{t}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {pests.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-205 uppercase tracking-wide border-b border-zinc-100 dark:border-zinc-850 pb-1">
                      Pest Protection
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                      {pests.map((pest) => (
                        <div key={pest.id} className="bg-amber-50/10 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/30 p-5 rounded-2xl space-y-2">
                          <h4 className="text-sm font-bold text-amber-800 dark:text-amber-400">{pest.name}</h4>
                          <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed">
                            {pest.description}
                          </p>
                          <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed">
                            <strong>Damage Signs:</strong> {pest.damage_signs}
                          </p>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">
                            <strong>Organic Control Methods:</strong>
                            <ul className="list-disc pl-4 mt-1 space-y-1">
                              {pest.organic_control.map((c, idx) => (
                                <li key={idx}>{c}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Recipes & Culinary Use */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-amber-500" /> Culinary Uses & Pakistani Recipes
            </h2>
            <p className="text-sm text-zinc-550 dark:text-zinc-400 leading-relaxed mb-4">
              {plant.recipes}
            </p>
          </div>

          {/* Comparison quick links */}
          <div className="glass rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-brand-200/30">
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-white text-base">Compare this Plant</h3>
              <p className="text-xs text-zinc-500 mt-1">Select and compare this crop side-by-side with others in our database.</p>
            </div>
            <Link
              href={`/compare`}
              className="px-6 py-3 rounded-2xl text-xs font-bold bg-brand-700 text-white hover:bg-brand-800 shadow-sm flex items-center gap-1 shrink-0"
            >
              <Scale className="h-4 w-4" /> Compare Database
            </Link>
          </div>
        </div>

        {/* Right Column: Nutrition + Warnings + Products */}
        <div className="space-y-8">
          {/* Nutrition Table */}
          <div className="glass rounded-3xl p-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Nutritional Profile</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">{plant.nutrition}</p>
            <div className="bg-white dark:bg-zinc-900/50 rounded-2xl overflow-hidden border border-zinc-200/50 dark:border-zinc-800/50 text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-950/50 text-zinc-400 font-bold uppercase border-b border-zinc-200/50 dark:border-zinc-800/50">
                    <th className="px-4 py-2">Nutrient</th>
                    <th className="px-4 py-2 text-right">DV%</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/50 dark:divide-zinc-800/50">
                  {plantNutrients.length > 0 ? (
                    plantNutrients.map((nut, i) => (
                      <tr key={i}>
                        <td className="px-4 py-2.5 font-medium">{nut.name} ({nut.value})</td>
                        <td className="px-4 py-2.5 text-right font-bold text-emerald-600 dark:text-emerald-450">
                          {nut.dv ? `${nut.dv}%` : 'Rich'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={2} className="px-4 py-4 text-center text-zinc-400">Nutrients loading...</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Health Benefits & Warnings */}
          <div className="glass rounded-3xl p-6 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                <Heart className="h-4 w-4" /> Health Benefits
              </h3>
              <p className="text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed">
                {plant.health_benefits}
              </p>
            </div>
            <div className="border-t border-zinc-105 dark:border-zinc-850 pt-4">
              <h3 className="text-sm font-bold text-red-750 dark:text-red-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                <AlertTriangle className="h-4 w-4" /> Possible Risks & Side Effects
              </h3>
              <p className="text-xs text-zinc-555 dark:text-zinc-400 leading-relaxed">
                {plant.possible_risks}
              </p>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="glass rounded-3xl p-6">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 mb-4">
                <ShoppingBag className="h-4.5 w-4.5 text-brand-650" /> Related Seed & Kits
              </h3>
              <div className="space-y-4">
                {relatedProducts.map((prod) => (
                  <Link
                    key={prod.id}
                    href={`/shop/${prod.slug}`}
                    className="flex items-center space-x-3 p-3 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200/50 dark:hover:border-zinc-800/80 transition-all group"
                  >
                    <img
                      src={prod.image_urls[0]}
                      alt={prod.name}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-zinc-808 dark:text-zinc-208 truncate group-hover:text-brand-650 transition-colors">
                        {prod.name}
                      </span>
                      <span className="block text-xs text-brand-600 dark:text-brand-405 font-bold">
                        Rs. {prod.price}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* References */}
          <div className="glass rounded-3xl p-6">
            <h3 className="text-xs font-bold text-zinc-405 dark:text-zinc-500 uppercase tracking-wider mb-3">
              Scientific References
            </h3>
            <ul className="space-y-2.5 text-xs">
              {plant.scientific_references.map((ref, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-brand-605 mr-2">&bull;</span>
                  <div>
                    <span className="block font-bold text-zinc-700 dark:text-zinc-300">{ref.title}</span>
                    <span className="block text-[10px] text-zinc-450">{ref.citation}</span>
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-brand-600 hover:underline block mt-0.5"
                      >
                        Read Study &rarr;
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
