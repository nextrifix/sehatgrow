"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_PLANTS } from "@/data/mockData";
import { Search, SlidersHorizontal, BookOpen, Leaf } from "lucide-react";

export default function Encyclopedia() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");

  const filteredPlants = MOCK_PLANTS.filter((plant) => {
    // Search match: English, Urdu, Roman Urdu, or Scientific name
    const matchesSearch =
      plant.english_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.urdu_name.includes(searchQuery) ||
      plant.roman_urdu.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.scientific_name.toLowerCase().includes(searchQuery.toLowerCase());

    // Difficulty match
    const matchesDifficulty =
      selectedDifficulty === "All" || plant.growing_difficulty === selectedDifficulty;

    // Type match
    const matchesType =
      selectedType === "All" ||
      (selectedType === "Sprouts" && plant.sprouting) ||
      (selectedType === "Microgreens" && plant.microgreen) ||
      (selectedType === "Herbs" && plant.tags.includes("Herbs"));

    return matchesSearch && matchesDifficulty && matchesType;
  });

  return (
    <>
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Page Header */}
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <div className="inline-flex p-3 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
            <BookOpen className="h-8 w-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Plant Encyclopedia
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Comprehensive guide to growing nutrient-dense sprouts, microgreens, herbs, and medicinal plants tailored for Pakistan's environment.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div className="md:col-span-2 relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plants (e.g., Alfalfa, Pudina, بروکلی)..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Difficulty Filter */}
            <div>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
              >
                <option value="All">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
              >
                <option value="All">All Types</option>
                <option value="Sprouts">Sprouts</option>
                <option value="Microgreens">Microgreens</option>
                <option value="Herbs">Herbs & Medicinal</option>
              </select>
            </div>

          </div>
        </div>

        {/* Plants List Grid */}
        {filteredPlants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPlants.map((plant) => (
              <div
                key={plant.id}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {plant.english_name}
                      </h3>
                      <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold">
                        {plant.scientific_name}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded bg-brand-50 dark:bg-brand-900/20 text-brand-800 dark:text-brand-400">
                      {plant.growing_difficulty}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{plant.urdu_name}</span>
                    <span>•</span>
                    <span className="italic">{plant.roman_urdu}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                    {plant.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {plant.sprouting && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50">
                        Sprouting
                      </span>
                    )}
                    {plant.microgreen && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-400 border border-green-200 dark:border-green-900/50">
                        Microgreens
                      </span>
                    )}
                    {plant.indoor && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 border border-blue-200 dark:border-blue-900/50">
                        Indoor Friendly
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-gray-100 dark:border-gray-800/40 bg-gray-50/50 dark:bg-gray-900/30 flex justify-between items-center">
                  <span className="text-xs text-gray-500">Time: {plant.growing_time}</span>
                  <Link
                    href={`/encyclopedia/${plant.slug}`}
                    className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    Grow Guide &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl">
            <Leaf className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No plants found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search filters or queries.</p>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
