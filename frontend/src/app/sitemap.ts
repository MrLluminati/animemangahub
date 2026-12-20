import type { MetadataRoute } from 'next';
import { brand } from '@/config/brand';
import { getPublishedArticles } from '@/lib/editorial';
export default function sitemap(): MetadataRoute.Sitemap {
 const articles = getPublishedArticles();
 const routes = ['/', '/anime', '/manga', '/about', '/contact', '/privacy-policy', '/terms', '/editorial-policy', '/content-safety-policy', '/copyright-policy', ...(articles.length ? ['/articles'] : []), ...Array.from(new Set(articles.map(a => '/articles/category/' + a.category)))];
 return [...routes.map(route => ({url: new URL(route, brand.websiteUrl).href})), ...articles.map(a => ({url: new URL('/articles/' + a.slug, brand.websiteUrl).href, lastModified: a.updatedAt || a.publishedAt}))];
}
