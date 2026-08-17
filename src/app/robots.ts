import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/seller', '/dashboard'],
    },
    sitemap: 'https://sehatgrow.pk/sitemap.xml',
  };
}
