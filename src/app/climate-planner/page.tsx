'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { mockCities, mockClimateZones } from '../../utils/mockData';
import { generatedPlants } from '../../utils/dataEngine';
import { MapPin, Calendar, Sun, Thermometer, Droplets, Info, HelpCircle } from 'lucide-react';

export default function ClimatePlannerPage() {
  const [selectedCityId, setSelectedCityId] = useState('city-karachi');
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toLocaleString('en-US', { month: 'long' })
  );
  const [heatFilter, setHeatFilter] = useState(false);
  const [balconyFilter, setBalconyFilter] = useState(false);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Resolve selected city and its zone
  const activeCity = mockCities.find((c) => c.id === selectedCityId)!;
  const activeZone = mockClimateZones.find((z) => z.id === activeCity.climate_zone_id)!;

  // Filter crops
  const filteredCrops = generatedPlants.filter((plant) => {
    // 1. Month filter check: is selectedMonth in sowing_months?
    // Some plants grow year-round (e.g. Wheatgrass, Mint)
    const isSowingMonth = plant.growing_calendar.sowing_months.some(
      (m) => m === selectedMonth || m.toLowerCase().includes('year-round')
    );

    // 2. Heat survivors filter check: does it tolerate temperatures up to 40°C?
    // Let's check the plant.temperature range. If it tolerates up to 35-40C+ or is year-round
    const isHeatSurvivor = !heatFilter || plant.temperature.includes('40°C') || plant.temperature.includes('48°C') || plant.slug === 'mint-pudina';

    // 3. Balcony / Container check
    const isBalconyFriendly = !balconyFilter || plant.balcony || plant.container_growing;

    return isSowingMonth && isHeatSurvivor && isBalconyFriendly;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 relative">
      <div className="glow-bg bg-brand-500/5 top-20 left-10" />

      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white">
          Pakistan Climate & Sowing Planner
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Custom sowing calendars adjusted to Karachi humidity, Lahore plains, Multan heat, and Quetta winter temperatures.
        </p>
      </div>

      {/* Controls: City & Month Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* City Select */}
        <div className="glass p-6 rounded-3xl space-y-4">
          <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider">
            Select Your City
          </label>
          <div className="relative">
            <select
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-805 dark:text-zinc-205 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              {mockCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.province})
                </option>
              ))}
            </select>
            <MapPin className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-400" />
          </div>

          {/* Climate Zone Description */}
          <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-brand-700 dark:text-brand-405">
              <Info className="h-4 w-4" /> Zone: {activeZone.name}
            </div>
            <p className="text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed">
              {activeZone.description}
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-zinc-400 border-t border-zinc-100 dark:border-zinc-850 pt-2 font-semibold">
              <span className="flex items-center"><Thermometer className="h-3 w-3 mr-1 text-red-500" /> Summer: {activeZone.avg_temp_summer}</span>
              <span className="flex items-center"><Thermometer className="h-3 w-3 mr-1 text-sky-500" /> Winter: {activeZone.avg_temp_winter}</span>
            </div>
          </div>
        </div>

        {/* Month Select */}
        <div className="glass p-6 rounded-3xl space-y-4">
          <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider">
            Sowing Month
          </label>
          <div className="relative">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-805 dark:text-zinc-205 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              {months.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <Calendar className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-400" />
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Planning ahead allows you to buy seeds and prepare organic growing soil so your seedlings sprout exactly at the seasonal transition.
          </p>
        </div>

        {/* Filters */}
        <div className="glass p-6 rounded-3xl space-y-4">
          <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider">
            Special Climatic Filters
          </label>
          <div className="space-y-3">
            <label className="flex items-center space-x-3 cursor-pointer text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={heatFilter}
                onChange={(e) => setHeatFilter(e.target.checked)}
                className="rounded text-brand-600 focus:ring-brand-500 h-4 w-4 border-zinc-300 dark:border-zinc-850"
              />
              <div>
                <span className="font-bold block">Heat Survivors (Tolerates 40°C+)</span>
                <span className="text-[10px] text-zinc-405">Filter plants that survive scorching plains summer heat</span>
              </div>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={balconyFilter}
                onChange={(e) => setBalconyFilter(e.target.checked)}
                className="rounded text-brand-600 focus:ring-brand-500 h-4 w-4 border-zinc-300 dark:border-zinc-850"
              />
              <div>
                <span className="font-bold block">Balcony & Container Friendly</span>
                <span className="text-[10px] text-zinc-405">Filter plants suited for apartment pots and small trays</span>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Sowing Recommendations Results */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-800 dark:text-white border-b border-zinc-100 dark:border-zinc-850 pb-2">
          Recommended Crops to Sow in <span className="text-brand-600 dark:text-brand-405">{selectedMonth}</span> for <span className="text-brand-600 dark:text-brand-450">{activeCity.name}</span>
        </h2>

        {filteredCrops.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredCrops.map((crop) => (
              <div key={crop.id} className="glass p-6 rounded-3xl flex flex-col justify-between h-full group hover:scale-[1.01] transition-transform">
                <div>
                  <div className="flex justify-between items-start text-[10px] font-bold text-zinc-400 uppercase mb-2">
                    <span>{crop.family}</span>
                    <span className="bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-400 px-2 py-0.5 rounded">
                      {crop.growing_difficulty}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {crop.english_name}{' '}
                    <span className="text-zinc-400 font-semibold">({crop.urdu_name})</span>
                  </h3>
                  <p className="text-xs text-zinc-500 mt-2 line-clamp-3 leading-relaxed">
                    {crop.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-850 grid grid-cols-2 gap-2 text-[10px] text-zinc-405">
                    <span className="flex items-center"><Thermometer className="h-3 w-3 mr-1 text-brand-600" /> {crop.temperature}</span>
                    <span className="flex items-center"><Sun className="h-3 w-3 mr-1 text-amber-500" /> {crop.sunlight}</span>
                    <span className="flex items-center"><Droplets className="h-3 w-3 mr-1 text-sky-500" /> {crop.water}</span>
                    <span className="flex items-center"><Calendar className="h-3 w-3 mr-1 text-brand-600" /> {crop.growing_time}</span>
                  </div>
                </div>

                <div className="mt-6 flex justify-between items-center border-t border-zinc-100 dark:border-zinc-850 pt-4">
                  <span className="text-[10px] text-zinc-400 font-bold uppercase">{crop.summer_winter} Crop</span>
                  <Link
                    href={`/plants/${crop.slug}`}
                    className="text-xs font-bold text-brand-700 dark:text-brand-405 hover:underline"
                  >
                    View Care Details &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass text-center py-16 max-w-sm mx-auto">
            <HelpCircle className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
            <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">No Recommended Crops</h3>
            <p className="text-xs text-zinc-500 mt-2">
              For this city and month, consider planting indoor microgreens or sprouts that aren't restricted by seasonal temperature spikes.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
