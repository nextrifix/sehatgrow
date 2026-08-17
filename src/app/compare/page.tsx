'use client';

import React, { useState } from 'react';
import { generatedPlants } from '../../utils/dataEngine';
import { mockPlantNutrients, mockVitamins, mockMinerals } from '../../utils/mockData';
import { Layers, Thermometer, Sun, Droplets, MapPin, Scale, Heart, AlertTriangle } from 'lucide-react';

export default function ComparePage() {
  const [plantASlug, setPlantASlug] = useState('moringa-sohanjana');
  const [plantBSlug, setPlantBSlug] = useState('spinach-palak');

  const plantA = generatedPlants.find((p) => p.slug === plantASlug)!;
  const plantB = generatedPlants.find((p) => p.slug === plantBSlug)!;

  // Resolve nutrients
  const getNutrientsForPlant = (slug: string) => {
    const matched = mockPlantNutrients.filter((n) => n.plant_slug === slug);
    return matched.map((n) => {
      let name = '';
      if (n.nutrient_type === 'vitamin') {
        name = mockVitamins.find((v) => v.id === n.nutrient_slug)?.name || '';
      } else {
        name = mockMinerals.find((m) => m.id === n.nutrient_slug)?.name || '';
      }
      return { name, val: n.amount_per_100g, dv: n.daily_value_percentage };
    });
  };

  const plantANutrients = getNutrientsForPlant(plantASlug);
  const plantBNutrients = getNutrientsForPlant(plantBSlug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 relative">
      <div className="glow-bg bg-brand-500/5 top-20 right-10" />

      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white">
          Compare Plants & Herbs
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Compare cultivation parameters, climate adaptability, and nutrition values side-by-side.
        </p>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 glass p-6 rounded-3xl">
        <div>
          <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-550 uppercase tracking-wider mb-2">
            First Plant
          </label>
          <select
            value={plantASlug}
            onChange={(e) => setPlantASlug(e.target.value)}
            className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-808 dark:text-zinc-208 focus:outline-none"
          >
            {generatedPlants.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.english_name} ({p.urdu_name})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-455 dark:text-zinc-555 uppercase tracking-wider mb-2">
            Second Plant (Compare To)
          </label>
          <select
            value={plantBSlug}
            onChange={(e) => setPlantBSlug(e.target.value)}
            className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-808 dark:text-zinc-208 focus:outline-none"
          >
            {generatedPlants.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.english_name} ({p.urdu_name})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="glass rounded-3xl overflow-hidden shadow-sm border border-zinc-200/50 dark:border-zinc-800/80">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-zinc-50 dark:bg-zinc-950/50 border-b border-zinc-200/50 dark:border-zinc-800/50 text-[10px] sm:text-xs font-bold uppercase text-zinc-400">
              <th className="px-6 py-4 w-1/3">Feature</th>
              <th className="px-6 py-4 w-1/3 text-brand-700 dark:text-brand-405 font-extrabold">{plantA.english_name}</th>
              <th className="px-6 py-4 w-1/3 text-emerald-700 dark:text-emerald-450 font-extrabold">{plantB.english_name}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200/50 dark:divide-zinc-800/50 font-medium text-zinc-700 dark:text-zinc-350">
            {/* Urdu name */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Urdu Name</td>
              <td className="px-6 py-4 font-semibold text-base">{plantA.urdu_name} ({plantA.roman_urdu})</td>
              <td className="px-6 py-4 font-semibold text-base">{plantB.urdu_name} ({plantB.roman_urdu})</td>
            </tr>

            {/* Scientific name */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Scientific Name</td>
              <td className="px-6 py-4 italic">{plantA.scientific_name} ({plantA.family})</td>
              <td className="px-6 py-4 italic">{plantB.scientific_name} ({plantB.family})</td>
            </tr>

            {/* Sowing Months */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Best Sowing Season</td>
              <td className="px-6 py-4">{plantA.growing_calendar.sowing_months.join(', ')} ({plantA.summer_winter})</td>
              <td className="px-6 py-4">{plantB.growing_calendar.sowing_months.join(', ')} ({plantB.summer_winter})</td>
            </tr>

            {/* Difficulty */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Difficulty & Duration</td>
              <td className="px-6 py-4">
                <span className="px-2 py-0.5 rounded bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-400 font-bold text-xs">{plantA.growing_difficulty}</span>
                <span className="block text-[10px] text-zinc-450 mt-1">Grows in: {plantA.growing_time}</span>
              </td>
              <td className="px-6 py-4">
                <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold text-xs">{plantB.growing_difficulty}</span>
                <span className="block text-[10px] text-zinc-455 mt-1">Grows in: {plantB.growing_time}</span>
              </td>
            </tr>

            {/* Climate suitability */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Pakistani Climate Zones</td>
              <td className="px-6 py-4">{plantA.pakistani_climate}</td>
              <td className="px-6 py-4">{plantB.pakistani_climate}</td>
            </tr>

            {/* Temperature */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Optimal Temperature</td>
              <td className="px-6 py-4 flex items-center gap-1"><Thermometer className="h-4 w-4 text-brand-650" /> {plantA.temperature}</td>
              <td className="px-6 py-4 flex items-center gap-1"><Thermometer className="h-4 w-4 text-emerald-650" /> {plantB.temperature}</td>
            </tr>

            {/* Sunlight & Water */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Sunlight & Water</td>
              <td className="px-6 py-4">
                <span className="flex items-center gap-1"><Sun className="h-4 w-4 text-amber-500" /> {plantA.sunlight}</span>
                <span className="flex items-center gap-1 mt-1"><Droplets className="h-4 w-4 text-sky-505" /> {plantA.water}</span>
              </td>
              <td className="px-6 py-4">
                <span className="flex items-center gap-1"><Sun className="h-4 w-4 text-amber-500" /> {plantB.sunlight}</span>
                <span className="flex items-center gap-1 mt-1"><Droplets className="h-4 w-4 text-sky-505" /> {plantB.water}</span>
              </td>
            </tr>

            {/* Local market prices */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Est. Local Price Range</td>
              <td className="px-6 py-4 font-bold text-brand-700 dark:text-brand-405">{plantA.local_price_range}</td>
              <td className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-450">{plantB.local_price_range}</td>
            </tr>

            {/* Key Nutrients */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Key Nutrients (per 100g)</td>
              <td className="px-6 py-4 space-y-1.5">
                {plantANutrients.length > 0 ? (
                  plantANutrients.map((n, i) => (
                    <div key={i} className="flex justify-between max-w-[200px] text-xs">
                      <span className="text-zinc-500 font-bold">{n.name}:</span>
                      <span className="font-extrabold text-zinc-800 dark:text-zinc-200">{n.val} ({n.dv}%)</span>
                    </div>
                  ))
                ) : (
                  <span className="text-zinc-400">Values not cached</span>
                )}
              </td>
              <td className="px-6 py-4 space-y-1.5">
                {plantBNutrients.length > 0 ? (
                  plantBNutrients.map((n, i) => (
                    <div key={i} className="flex justify-between max-w-[200px] text-xs">
                      <span className="text-zinc-500 font-bold">{n.name}:</span>
                      <span className="font-extrabold text-zinc-800 dark:text-zinc-200">{n.val} ({n.dv}%)</span>
                    </div>
                  ))
                ) : (
                  <span className="text-zinc-400">Values not cached</span>
                )}
              </td>
            </tr>

            {/* Traditional Medical Uses */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Traditional Uses</td>
              <td className="px-6 py-4 text-xs leading-relaxed">{plantA.traditional_uses}</td>
              <td className="px-6 py-4 text-xs leading-relaxed">{plantB.traditional_uses}</td>
            </tr>

            {/* Scientific evidence */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold">Scientific Evidence</td>
              <td className="px-6 py-4 text-xs leading-relaxed">{plantA.scientific_evidence}</td>
              <td className="px-6 py-4 text-xs leading-relaxed">{plantB.scientific_evidence}</td>
            </tr>

            {/* Health risks warnings */}
            <tr>
              <td className="px-6 py-4 bg-zinc-50/30 dark:bg-zinc-900/10 font-bold text-red-750 dark:text-red-400">Precautions & Risks</td>
              <td className="px-6 py-4 text-xs leading-relaxed text-zinc-550 flex items-start gap-1"><AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" /> <span>{plantA.possible_risks}</span></td>
              <td className="px-6 py-4 text-xs leading-relaxed text-zinc-555 flex items-start gap-1"><AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" /> <span>{plantB.possible_risks}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
