'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { generatedPlants } from '../../utils/dataEngine';
import { Search, Filter, Leaf, ShieldAlert, Thermometer, Sun, Droplets, Map } from 'lucide-react';

export default function PlantsPage() {
  const [search, setSearch] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [selectedMethod, setSelectedMethod] = useState<string>('All');

  // Filter logic
  const filteredPlants = generatedPlants.filter((plant) => {
    const matchesSearch =
      plant.english_name.toLowerCase().includes(search.toLowerCase()) ||
      plant.urdu_name.includes(search) ||
      plant.roman_urdu.toLowerCase().includes(search.toLowerCase()) ||
      plant.scientific_name.toLowerCase().includes(search.toLowerCase());

    const matchesDifficulty = selectedDifficulty === 'All' || plant.growing_difficulty === selectedDifficulty;

    const matchesLocation =
      selectedLocation === 'All' ||
      (selectedLocation === 'Indoor' && plant.indoor) ||
      (selectedLocation === 'Outdoor' && plant.outdoor) ||
      (selectedLocation === 'Balcony' && plant.balcony) ||
      (selectedLocation === 'Container' && plant.container_growing);

    const matchesMethod =
      selectedMethod === 'All' ||
      (selectedMethod === 'Hydroponics' && plant.hydroponics) ||
      (selectedMethod === 'Aeroponics' && plant.aeroponics) ||
      (selectedMethod === 'Microgreens' && plant.microgreen) ||
      (selectedMethod === 'Sprouting' && plant.sprouting);

    return matchesSearch && matchesDifficulty && matchesLocation && matchesMethod;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
      <div className="glow-bg bg-brand-500/5 top-10 left-10" />

      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white">
          Plant & Herb Encyclopedia
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Explore names, scientific families, growing calendars, and health benefits tailored for Pakistan's climate.
        </p>
      </div>

      {/* Search & Filters Controls */}
      <div className="glass rounded-3xl p-6 mb-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Search */}
        <div className="relative lg:col-span-2">
          <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
            Search Plants
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Search by name, Urdu name, Roman Urdu, scientific..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
            Difficulty
          </label>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="w-full px-3 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
            Grow Location
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full px-3 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="All">All Locations</option>
            <option value="Indoor">Indoor Only</option>
            <option value="Outdoor">Outdoor Garden</option>
            <option value="Balcony">Balcony Setup</option>
            <option value="Container">Container / Pot</option>
          </select>
        </div>
      </div>

      {/* Methods filter chips */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {['All', 'Hydroponics', 'Aeroponics', 'Microgreens', 'Sprouting'].map((method) => (
          <button
            key={method}
            onClick={() => setSelectedMethod(method)}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              selectedMethod === method
                ? 'bg-brand-700 text-white border-brand-700 dark:bg-brand-600 dark:border-brand-600'
                : 'bg-white dark:bg-zinc-900 text-zinc-650 dark:text-zinc-350 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-850'
            }`}
          >
            {method === 'All' ? 'All Methods' : method}
          </button>
        ))}
      </div>

      {/* Plant Grid */}
      {filteredPlants.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlants.map((plant) => (
            <div key={plant.id} className="glass rounded-3xl overflow-hidden shadow-sm flex flex-col group h-full justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={plant.image_url || '/placeholder.jpg'}
                    alt={plant.english_name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-brand-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    {plant.growing_difficulty}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-550 mb-2">
                    <span>{plant.family}</span>
                    <span className="font-semibold text-brand-600 dark:text-brand-400 italic">
                      {plant.scientific_name}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-450 transition-colors">
                    {plant.english_name}{' '}
                    <span className="text-zinc-400 font-medium text-lg ml-1">({plant.urdu_name})</span>
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-3 line-clamp-3">
                    {plant.description}
                  </p>

                  {/* Micro Specs */}
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <Thermometer className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{plant.temperature}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Sun className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{plant.sunlight}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Droplets className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{plant.water}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Map className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{plant.growing_time}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-zinc-100 dark:border-zinc-800/80 mt-2 flex justify-between items-center">
                <span className="text-xs text-zinc-400 dark:text-zinc-500">Urdu: {plant.roman_urdu}</span>
                <Link
                  href={`/plants/${plant.slug}`}
                  className="text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline flex items-center gap-1"
                >
                  View Details & Guides &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass text-center py-16 rounded-3xl max-w-md mx-auto">
          <Leaf className="h-12 w-12 text-zinc-405 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No Plants Found</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
            Try adjusting your search criteria or changing your filters.
          </p>
        </div>
      )}
    </div>
  );
}
