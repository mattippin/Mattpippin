import type { MetadataRoute } from 'next';
import { categories, products } from '@/lib/catalog';
import { articles } from '@/lib/content';
import { SITE } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/shop',
    '/collections',
    '/product',
    '/about',
    '/our-mission',
    '/veteran-owned',
    '/contact',
    '/faq',
    '/returns',
    '/shipping',
    '/privacy',
    '/terms',
    '/blog',
    '/pet-health-library',
    '/rewards',
    '/affiliate',
    '/wholesale',
    '/subscriptions',
    '/account-dashboard',
    '/checkout',
    '/ai-tools',
    '/order-tracking',
    '/gift-cards',
    '/ai-command-center',
    '/admin'
  ];

  return [
    ...staticRoutes.map((route) => ({ url: `${SITE.domain}${route}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: route === '' ? 1 : 0.7 })),
    ...categories.map((category) => ({ url: `${SITE.domain}/collections/${category.slug}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...products.map((product) => ({ url: `${SITE.domain}/products/${product.slug}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.85 })),
    ...articles.map((article) => ({ url: `${SITE.domain}/blog/${article.slug}`, lastModified: new Date(article.date), changeFrequency: 'monthly' as const, priority: 0.75 }))
  ];
}
