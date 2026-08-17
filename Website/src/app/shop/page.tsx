"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Search, Check } from "lucide-react";

export default function Shop() {
  const { addToCart, cart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedProductIds, setAddedProductIds] = useState<string[]>([]);

  const handleAddToCart = (product: typeof MOCK_PRODUCTS[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
    });
    
    // Add visual feedback
    setAddedProductIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedProductIds((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
  };

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ["All", "Seeds", "Equipment", "Growing Media"];

  return (
    <>
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        
        {/* Header */}
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Shop Grow Essentials
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sustainably sourced, high-germination sprouting seeds, premium microgreen trays, organic coco coir, and hydroponic setups.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-sm space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-brand-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[250px]">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
            />
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-250"
              >
                {/* Product Image placeholder */}
                <div className="relative aspect-square bg-gray-100 dark:bg-gray-850 flex items-center justify-center p-6 border-b border-gray-100 dark:border-gray-800/40">
                  <ShoppingBag className="h-14 w-14 text-gray-400" />
                  {product.compare_at_price && (
                    <span className="absolute top-3 left-3 bg-red-650 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded">
                      Sale
                    </span>
                  )}
                </div>

                {/* Product details */}
                <div className="p-5 flex-grow space-y-2">
                  <span className="text-[10px] uppercase font-bold text-brand-650 dark:text-brand-400 tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{product.description}</p>
                  
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="text-lg font-extrabold text-gray-900 dark:text-white">Rs. {product.price}</span>
                    {product.compare_at_price && (
                      <span className="text-xs line-through text-gray-400">Rs. {product.compare_at_price}</span>
                    )}
                  </div>
                </div>

                {/* Cart action */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`w-full py-2.5 text-white font-medium text-sm rounded-lg transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm ${
                      addedProductIds.includes(product.id)
                        ? "bg-green-600"
                        : "bg-brand-600 hover:bg-brand-700 dark:bg-brand-750 dark:hover:bg-brand-800"
                    }`}
                  >
                    {addedProductIds.includes(product.id) ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl">
            <ShoppingBag className="mx-auto h-12 w-12 text-gray-450" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No products found</h3>
            <p className="mt-1 text-sm text-gray-500 font-normal">Check back later or change your keywords.</p>
          </div>
        )}

      </main>

      <Footer />
    </>
  );
}
