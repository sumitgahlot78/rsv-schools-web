import type { MetadataRoute } from 'next';
import { getAllPageSlugs, getAllPostSlugs } from '@/lib/wp-api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://rsv.journeysafari.com';

  const [pages, posts] = await Promise.all([
    getAllPageSlugs().catch(() => []),
    getAllPostSlugs().catch(() => []),
  ]);

  const pageEntries: MetadataRoute.Sitemap = pages
    .filter((p) => p.slug !== 'newpage')
    .map((p) => ({
      url: p.slug === 'home' ? baseUrl : `${baseUrl}/${p.slug}`,
      lastModified: new Date(p.modified),
      changeFrequency: 'weekly',
      priority: p.slug === 'home' ? 1.0 : 0.8,
    }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.modified),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    ...pageEntries,
    ...postEntries,
    { url: `${baseUrl}/notices`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/rsv-alumni`, changeFrequency: 'monthly', priority: 0.6 },
  ];
}
