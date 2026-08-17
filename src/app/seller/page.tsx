'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockProducts, mockCategories } from '../../utils/mockData';
import { Product } from '../../types/database.types';
import { 
  Store, 
  Plus, 
  Trash2, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  PlusCircle, 
  AlertCircle,
  Check
} from 'lucide-react';

export default function SellerDashboard() {
  const { user, role } = useAuth();
  const [products, setProducts] = useState<Product[]>(mockProducts);

  // Form states
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState(mockCategories[0]?.id || '');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [newProductDesc, setNewProductDesc] = useState('');
  const [newProductImg, setNewProductImg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!user || (role !== 'seller' && role !== 'admin')) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="glass rounded-3xl p-8 space-y-4">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white">Access Denied</h1>
          <p className="text-sm text-zinc-550 dark:text-zinc-400">
            Please log in with a seller account to manage inventory and products.
          </p>
        </div>
      </div>
    );
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice || !newProductDesc) {
      alert('Please fill out all fields.');
      return;
    }

    const priceNum = parseFloat(newProductPrice);
    if (isNaN(priceNum)) {
      alert('Please enter a valid price.');
      return;
    }

    const newProd: Product = {
      id: 'prod-custom-' + Math.random().toString(36).substr(2, 9),
      name: newProductName,
      slug: newProductName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: newProductDesc,
      price: priceNum,
      compare_at_price: null,
      image_urls: [newProductImg || 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800'],
      category_id: newProductCategory,
      plant_id: null,
      is_featured: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    setProducts([newProd, ...products]);
    setIsSuccess(true);

    // Reset Form
    setNewProductName('');
    setNewProductPrice('');
    setNewProductDesc('');
    setNewProductImg('');

    setTimeout(() => setIsSuccess(false), 3000);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  // Mocked Metrics
  const metrics = [
    { title: 'Total Sales (PKR)', value: 'Rs. 45,950', icon: <TrendingUp className="h-6 w-6 text-brand-600" /> },
    { title: 'Active Orders', value: '3', icon: <ShoppingBag className="h-6 w-6 text-emerald-600" /> },
    { title: 'My Catalog Items', value: products.length, icon: <Store className="h-6 w-6 text-earth-600" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Welcome Banner */}
      <div className="glass rounded-3xl p-6 sm:p-8 flex items-center gap-4 shadow-sm">
        <Store className="h-12 w-12 text-brand-650" />
        <div>
          <span className="text-xs font-bold text-zinc-405 dark:text-zinc-500 uppercase tracking-widest">
            Seller Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
            Store Manager: {user.full_name}
          </h1>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric) => (
          <div key={metric.title} className="glass p-6 rounded-3xl flex items-center justify-between shadow-sm">
            <div>
              <span className="block text-xs font-semibold text-zinc-450 dark:text-zinc-500 uppercase">
                {metric.title}
              </span>
              <span className="block text-2xl font-extrabold text-zinc-800 dark:text-white mt-1">
                {metric.value}
              </span>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80">
              {metric.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Forms and Product management grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Product Form */}
        <div className="lg:col-span-1 glass p-6 rounded-3xl h-fit">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-4">
            <PlusCircle className="h-5 w-5 text-brand-650" /> Add Product to Shop
          </h2>
          <form onSubmit={handleAddProduct} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-1.5">
                Product Name
              </label>
              <input
                type="text"
                required
                value={newProductName}
                onChange={(e) => setNewProductName(e.target.value)}
                placeholder="e.g. Organic Basil Seeds"
                className="w-full px-4 py-2 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                value={newProductCategory}
                onChange={(e) => setNewProductCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                {mockCategories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-1.5">
                Price (PKR)
              </label>
              <input
                type="number"
                required
                value={newProductPrice}
                onChange={(e) => setNewProductPrice(e.target.value)}
                placeholder="e.g. 250"
                className="w-full px-4 py-2 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-1.5">
                Image URL (Optional)
              </label>
              <input
                type="text"
                value={newProductImg}
                onChange={(e) => setNewProductImg(e.target.value)}
                placeholder="https://..."
                className="w-full px-4 py-2 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-zinc-455 dark:text-zinc-500 uppercase tracking-wider mb-1.5">
                Description
              </label>
              <textarea
                required
                rows={3}
                value={newProductDesc}
                onChange={(e) => setNewProductDesc(e.target.value)}
                placeholder="Product description..."
                className="w-full px-4 py-2 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-505 font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              {isSuccess ? <><Check className="h-4 w-4" /> Added!</> : 'Add Product'}
            </button>
          </form>
        </div>

        {/* Product Catalog Listing */}
        <div className="lg:col-span-2 glass p-6 rounded-3xl">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Current Shop Catalog</h2>
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {products.map((p) => (
              <div key={p.id} className="bg-white dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center space-x-3 min-w-0">
                  <img
                    src={p.image_urls[0]}
                    alt={p.name}
                    className="h-10 w-10 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <span className="block font-bold text-zinc-800 dark:text-zinc-200 truncate">{p.name}</span>
                    <span className="text-brand-600 font-bold">Rs. {p.price}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteProduct(p.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
