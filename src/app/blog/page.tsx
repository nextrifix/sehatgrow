'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { mockBlogs } from '../../utils/mockData';
import { Search, BookOpen, Clock, Calendar, ArrowRight } from 'lucide-react';

export default function BlogPage() {
  const [search, setSearch] = useState('');

  const filteredBlogs = mockBlogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    blog.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Title */}
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest bg-brand-50 dark:bg-brand-950/50 px-3.5 py-1.5 rounded-full border border-brand-200/50 dark:border-brand-900/50">
          Educational Center
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-905 dark:text-white mt-4">
          Growing Guides & Healthy Recipes
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto">
          Articles, step-by-step crop guides, and nutritional breakdown for Pakistani home growers.
        </p>
      </div>

      {/* Search Input */}
      <div className="max-w-md mx-auto mb-10">
        <div className="relative">
          <input
            type="text"
            placeholder="Search articles & guides..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
        </div>
      </div>

      {/* Blog Cards Grid */}
      {filteredBlogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredBlogs.map((blog) => (
            <div key={blog.id} className="glass rounded-3xl overflow-hidden shadow-sm flex flex-col group h-full justify-between">
              <div>
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={blog.image_url || '/placeholder.jpg'}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  <div className="absolute top-4 left-4 bg-brand-605 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Sowing Guide
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-xs text-zinc-405 dark:text-zinc-500 gap-4 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {new Date(blog.published_at!).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> 5 min read
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-450 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-405 mt-3 line-clamp-3 leading-relaxed">
                    {blog.content}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-zinc-100 dark:border-zinc-800/80 mt-2 flex justify-between items-center">
                <span className="text-xs text-zinc-400">By SehatGrow Agronomist</span>
                <Link
                  href={`/blog/${blog.slug}`}
                  className="text-xs font-bold text-brand-700 dark:text-brand-405 hover:underline flex items-center gap-1 group"
                >
                  Read Full Guide <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass text-center py-16 rounded-3xl max-w-sm mx-auto">
          <BookOpen className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No Guides Found</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
            Try adjusting your search criteria.
          </p>
        </div>
      )}
    </div>
  );
}
