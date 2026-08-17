import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_PLANTS, MOCK_PRODUCTS } from "@/data/mockData";
import { ArrowLeft, Thermometer, Sun, Droplets, Calendar, BookOpen, ShoppingBag, ShieldAlert, BadgeInfo, CheckCircle } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function PlantDetail({ params }: PageProps) {
  const resolvedParams = await params;
  const plant = MOCK_PLANTS.find((p) => p.slug === resolvedParams.slug);

  if (!plant) {
    return (
      <>
        <Navbar />
        <main className="flex-grow max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Plant Not Found</h1>
          <p className="text-gray-500">The plant guide you are looking for does not exist.</p>
          <Link href="/encyclopedia" className="inline-flex items-center gap-2 text-brand-600 hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Encyclopedia
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  // Find products associated with this plant
  const relatedProducts = MOCK_PRODUCTS.filter((prod) =>
    prod.related_plants.includes(plant.slug)
  );

  return (
    <>
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Back Link */}
        <div>
          <Link
            href="/encyclopedia"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Plant Encyclopedia
          </Link>
        </div>

        {/* Hero Section */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full">
                {plant.growing_difficulty} Difficulty
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
                {plant.english_name}
              </h1>
              <p className="text-sm italic text-gray-500 dark:text-gray-400">
                {plant.scientific_name} • Family: {plant.family}
              </p>
            </div>

            {/* Urdu / Roman Urdu box */}
            <div className="flex gap-6 p-4 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 text-sm">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Urdu Name</span>
                <span className="font-bold text-lg text-brand-700 dark:text-brand-400">{plant.urdu_name}</span>
              </div>
              <div className="border-l border-gray-200 dark:border-gray-800 pl-6">
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Roman Urdu</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{plant.roman_urdu}</span>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
              {plant.description}
            </p>

            {/* Growing Attributes Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-950 rounded-lg">
                <Thermometer className="h-5 w-5 text-red-500" />
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Temp</span>
                  <span className="text-xs font-medium">{plant.temperature.split(" (")[0]}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-950 rounded-lg">
                <Sun className="h-5 w-5 text-amber-500" />
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Sunlight</span>
                  <span className="text-xs font-medium">{plant.sunlight}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-950 rounded-lg">
                <Droplets className="h-5 w-5 text-blue-500" />
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Water</span>
                  <span className="text-xs font-medium">{plant.water}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-950 rounded-lg">
                <Calendar className="h-5 w-5 text-brand-500" />
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Growing Time</span>
                  <span className="text-xs font-medium">{plant.growing_time}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Specifications Sidebar */}
          <div className="space-y-6 lg:border-l lg:border-gray-200 lg:dark:border-gray-800 lg:pl-8">
            <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-xs">
              Growing Method Suitability
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs font-medium">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.indoor ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span>Indoor</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.outdoor ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span>Outdoor</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.balcony ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span>Balcony</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.container_growing ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span>Containers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.hydroponics ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span>Hydroponics</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.aeroponics ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span>Aeroponics</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.microgreen ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span>Microgreens</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.sprouting ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span>Sprouting</span>
              </div>
            </div>

            <div className="p-4 bg-brand-50 dark:bg-brand-950/20 rounded-xl space-y-2 text-xs">
              <h4 className="font-bold text-brand-800 dark:text-brand-400 uppercase tracking-wider flex items-center gap-1.5">
                <BadgeInfo className="h-4 w-4" />
                <span>Pakistani Climate Suitability</span>
              </h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {plant.pakistani_climate}
              </p>
            </div>
          </div>
        </div>

        {/* Nutritional & Health Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Health Benefits Card */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <span>Health Benefits</span>
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              {plant.health_benefits.map((benefit, index) => (
                <li key={index} className="flex gap-2 leading-relaxed">
                  <span className="font-bold text-brand-600">&bull;</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Risks & Contraindications */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-red-600 dark:text-red-400 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5" />
              <span>Risks & Precautions</span>
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              {plant.possible_risks.map((risk, index) => (
                <li key={index} className="flex gap-2 leading-relaxed">
                  <span className="font-bold text-red-500">&bull;</span>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Cultivation, Harvest & Storage */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Cultivation & Harvesting Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
            <div className="space-y-2">
              <h4 className="font-bold text-brand-700 dark:text-brand-450 uppercase tracking-wide text-xs">Harvesting Guide</h4>
              <p className="text-gray-600 dark:text-gray-400">{plant.harvest}</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-brand-700 dark:text-brand-450 uppercase tracking-wide text-xs">Storage & Preservation</h4>
              <p className="text-gray-600 dark:text-gray-400">{plant.storage}</p>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recommended Growing Tools & Seeds</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 flex flex-col md:flex-row gap-4 items-center shadow-sm"
                >
                  <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ShoppingBag className="h-8 w-8 text-gray-450" />
                  </div>
                  <div className="flex-grow space-y-1 text-center md:text-left">
                    <span className="text-[10px] uppercase font-bold text-brand-600 tracking-wider block">
                      {prod.category}
                    </span>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{prod.name}</h4>
                    <p className="text-xs text-gray-500 line-clamp-1">{prod.description}</p>
                    <span className="text-sm font-extrabold text-gray-900 dark:text-white block pt-1">
                      Rs. {prod.price}
                    </span>
                  </div>
                  <div className="w-full md:w-auto flex-shrink-0">
                    <Link
                      href="/shop"
                      className="w-full md:w-auto px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-medium text-xs rounded-lg transition-colors inline-flex justify-center items-center gap-1 shadow-sm"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>View in Shop</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQs */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {plant.faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm space-y-2"
              >
                <h4 className="font-bold text-gray-900 dark:text-white text-base">
                  Q: {faq.question}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  A: {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </>
  );
}
