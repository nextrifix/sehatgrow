import { Metadata } from 'next';

interface SeoProps {
  title: string;
  description: string;
  slug?: string;
  imageUrl?: string;
  type?: 'website' | 'article' | 'product';
  publishedTime?: string;
  authorName?: string;
}

export function generateSeoMetadata({
  title,
  description,
  slug = '',
  imageUrl = 'https://sehatgrow.pk/images/og-default.jpg',
  type = 'website',
  publishedTime,
  authorName,
}: SeoProps): Metadata {
  const url = `https://sehatgrow.pk/${slug}`;
  const fullTitle = `${title} | SehatGrow AI`;

  const openGraph: any = {
    title: fullTitle,
    description,
    url,
    siteName: 'SehatGrow',
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    locale: 'ur_PK',
    type,
  };

  if (type === 'article' && publishedTime) {
    openGraph.publishedTime = publishedTime;
    if (authorName) {
      openGraph.authors = [authorName];
    }
  }

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [imageUrl],
      creator: '@SehatGrow',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function generateJsonLd(type: 'Organization' | 'BreadcrumbList' | 'Product' | 'Article' | 'FAQPage', data: any) {
  const baseSchema = {
    '@context': 'https://schema.org',
  };

  switch (type) {
    case 'Organization':
      return {
        ...baseSchema,
        '@type': 'Organization',
        name: 'SehatGrow',
        url: 'https://sehatgrow.pk',
        logo: 'https://sehatgrow.pk/logo.png',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+92-300-1234567',
          contactType: 'customer service',
          areaServed: 'PK',
          availableLanguage: ['Urdu', 'English'],
        },
      };

    case 'BreadcrumbList':
      return {
        ...baseSchema,
        '@type': 'BreadcrumbList',
        itemListElement: data.items.map((item: { name: string; url: string }, index: number) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: `https://sehatgrow.pk${item.url}`,
        })),
      };

    case 'Product':
      return {
        ...baseSchema,
        '@type': 'Product',
        name: data.name,
        image: data.images,
        description: data.description,
        sku: data.id,
        offers: {
          '@type': 'Offer',
          url: `https://sehatgrow.pk/shop/${data.slug}`,
          priceCurrency: 'PKR',
          price: data.price,
          availability: data.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
        },
      };

    case 'Article':
      return {
        ...baseSchema,
        '@type': 'Article',
        headline: data.title,
        image: [data.imageUrl],
        datePublished: data.publishedAt,
        author: {
          '@type': 'Person',
          name: data.authorName || 'SehatGrow Team',
        },
        publisher: {
          '@type': 'Organization',
          name: 'SehatGrow',
          logo: {
            '@type': 'ImageObject',
            url: 'https://sehatgrow.pk/logo.png',
          },
        },
        description: data.description,
      };

    case 'FAQPage':
      return {
        ...baseSchema,
        '@type': 'FAQPage',
        mainEntity: data.faqs.map((faq: { question: string; answer: string }) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      };

    default:
      return baseSchema;
  }
}
