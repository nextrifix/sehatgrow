import { MetadataRoute } from 'next';
import { generatedPlants, generatedProducts, generatedRecipes } from '../utils/dataEngine';
import { mockBlogs } from '../utils/mockData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://sehatgrow.pk';

  // Static routes
  const staticRoutes = [
    '',
    '/plants',
    '/shop',
    '/blog',
    '/contact',
    '/auth',
    '/recipes',
    '/glossary',
    '/climate-planner',
    '/compare',
    '/nutrition'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic Plants sitemap entries (200)
  const plantRoutes = generatedPlants.map((plant) => ({
    url: `${baseUrl}/plants/${plant.slug}`,
    lastModified: new Date(plant.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Dynamic Products sitemap entries (100)
  const productRoutes = generatedProducts.map((product) => ({
    url: `${baseUrl}/shop/${product.slug}`,
    lastModified: new Date(product.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Dynamic Recipes sitemap entries (150)
  const recipeRoutes = generatedRecipes.map((recipe) => ({
    url: `${baseUrl}/recipes/${recipe.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // Dynamic Blogs sitemap entries
  const blogRoutes = mockBlogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(blog.published_at || blog.created_at),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...plantRoutes, ...productRoutes, ...recipeRoutes, ...blogRoutes];
}
