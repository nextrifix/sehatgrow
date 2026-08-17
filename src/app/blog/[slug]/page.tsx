import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mockBlogs } from '../../../utils/mockData';
import { ArrowLeft, Calendar, Clock, ChevronRight, User, Share2 } from 'lucide-react';
import { generateSeoMetadata, generateJsonLd } from '../../../utils/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const blog = mockBlogs.find((b) => b.slug === slug);
  if (!blog) return {};

  return generateSeoMetadata({
    title: blog.title,
    description: blog.content.substring(0, 160) + '...',
    slug: `blog/${slug}`,
    imageUrl: blog.image_url || undefined,
    type: 'article',
    publishedTime: blog.published_at || undefined,
    authorName: 'SehatGrow Team',
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = mockBlogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const jsonLd = generateJsonLd('Article', {
    title: blog.title,
    imageUrl: blog.image_url,
    publishedAt: blog.published_at,
    authorName: 'SehatGrow Team',
    description: blog.content.substring(0, 150),
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs text-zinc-400 dark:text-zinc-550 mb-8">
        <Link href="/" className="hover:underline">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/blog" className="hover:underline">Blog</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-700 dark:text-zinc-350 font-medium truncate max-w-[200px]">
          {blog.title}
        </span>
      </div>

      <Link
        href="/blog"
        className="inline-flex items-center text-sm font-semibold text-zinc-650 dark:text-zinc-350 hover:text-brand-605 dark:hover:text-brand-405 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog
      </Link>

      <article className="space-y-6">
        {/* Blog Meta */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-brand-605 dark:text-brand-405 uppercase tracking-wider">
            Pakistan Growing Guide
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white leading-tight">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-405 dark:text-zinc-500 pt-2 border-y border-zinc-100 dark:border-zinc-850 py-3">
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" /> SehatGrow Agronomist
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {new Date(blog.published_at!).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> 5 min read
            </span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-video w-full rounded-3xl overflow-hidden shadow-sm border border-zinc-200/50 dark:border-zinc-800/50">
          <img
            src={blog.image_url || '/placeholder.jpg'}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body Content */}
        <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm sm:text-base whitespace-pre-line space-y-4 pt-4">
          {blog.content}
        </div>

        {/* Footer actions */}
        <div className="border-t border-zinc-100 dark:border-zinc-850 pt-8 flex items-center justify-between text-xs text-zinc-400">
          <span>Category: Microgreens, Seeds, Home Gardening</span>
          <button className="flex items-center gap-1.5 font-semibold text-brand-700 hover:underline">
            <Share2 className="h-4 w-4" /> Share Article
          </button>
        </div>
      </article>
    </div>
  );
}
