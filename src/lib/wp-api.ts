import { cache } from 'react';
import type { PaginatedResponse, WPCategory, WPMedia, WPPage, WPPost } from '@/types/wordpress';
import { getLocalMediaUrl } from '@/lib/media-resolver';

const WP_API_BASE =
  process.env.NEXT_PUBLIC_WP_API_BASE || 'https://rsvschools.com/wp-json/wp/v2';
const WP_FETCH_TIMEOUT_MS = 12000;

/**
 * Rewrites legacy Hostinger staging URLs to the live production domain
 * and resolves WordPress uploads to local public/wp-content/uploads/ when present.
 */
export function normalizeMediaUrl(url: string): string {
  return getLocalMediaUrl(url);
}

/**
 * Routes WordPress image URLs directly to the canonical rsvschools.com CDN.
 */
export function proxyImageUrl(url: string): string {
  return normalizeMediaUrl(url);
}

/**
 * Strips HTML tags and decodes common HTML entities for clean plain text.
 */
export function stripHtml(html: string): string {
  if (!html) return '';
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#8217;|&rsquo;/gi, "'")
    .replace(/&#8216;|&lsquo;/gi, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&#8211;|&ndash;/gi, '–')
    .replace(/&#8212;|&mdash;/gi, '—')
    .replace(/&amp;/gi, '&')
    .replace(/\u200B/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts non-placeholder image URLs from rendered WordPress/Elementor HTML.
 */
export function extractImagesFromHtml(html: string): string[] {
  if (!html) return [];
  const matches = [...html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)];
  const urls = matches
    .map((m) => normalizeMediaUrl(m[1]))
    .filter(
      (u) =>
        (u.startsWith('http') || u.startsWith('/')) &&
        !u.includes('elementor/assets/images/placeholder.png') &&
        !u.startsWith('data:')
    )
    .map((u) => proxyImageUrl(u));
  return [...new Set(urls)];
}

async function wpFetchResponse(path: string, revalidate = 300, retries = 2): Promise<Response> {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(`${WP_API_BASE}${path}`, {
        next: { revalidate },
        signal: AbortSignal.timeout(WP_FETCH_TIMEOUT_MS),
        headers: {
          Accept: 'application/json',
        },
      });
      if (res.ok) {
        return res;
      }
      lastError = new Error(`WordPress API error ${res.status} on ${path}`);
      if (res.status < 500 && res.status !== 429) {
        throw lastError;
      }
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
    if (attempt < retries) {
      await new Promise((r) => setTimeout(r, 250 * (attempt + 1)));
    }
  }
  throw lastError ?? new Error(`WordPress API failed on ${path}`);
}

async function wpFetch<T>(path: string, revalidate = 300, retries = 2): Promise<T> {
  const res = await wpFetchResponse(path, revalidate, retries);
  return (await res.json()) as T;
}

export const getPageBySlug = cache(async (slug: string): Promise<WPPage | null> => {
  const pages = await wpFetch<WPPage[]>(`/pages?slug=${encodeURIComponent(slug)}`);
  return pages[0] ?? null;
});

export async function getPagesCount(): Promise<number> {
  try {
    const res = await fetch(`${WP_API_BASE}/pages?per_page=1&_fields=id`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(WP_FETCH_TIMEOUT_MS),
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return 0;
    return parseInt(res.headers.get('x-wp-total') || '0', 10);
  } catch {
    return 0;
  }
}

export async function getPagesBySlugs(slugs: string[]): Promise<Record<string, WPPage>> {
  const map: Record<string, WPPage> = {};
  const batchSize = 4;

  for (let i = 0; i < slugs.length; i += batchSize) {
    const batch = slugs.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map(async (slug) => {
        try {
          const page = await getPageBySlug(slug);
          return [slug, page] as const;
        } catch {
          return [slug, null] as const;
        }
      })
    );
    for (const [slug, page] of results) {
      if (page) map[slug] = page;
    }
  }
  return map;
}

export async function getPosts(page = 1, perPage = 10): Promise<PaginatedResponse<WPPost>> {
  const res = await wpFetchResponse(`/posts?_embed&per_page=${perPage}&page=${page}`, 300);
  const items = (await res.json()) as WPPost[];
  const total = parseInt(res.headers.get('x-wp-total') || String(items.length), 10);
  const totalPages = parseInt(res.headers.get('x-wp-totalpages') || '1', 10);
  return { items, total, totalPages };
}

export async function getMediaPage(
  page = 1,
  perPage = 100,
  mimeType?: string
): Promise<PaginatedResponse<WPMedia>> {
  const mimeParam = mimeType ? `&mime_type=${encodeURIComponent(mimeType)}` : '';
  const res = await wpFetchResponse(`/media?per_page=${perPage}&page=${page}${mimeParam}`, 600);
  const items = (await res.json()) as WPMedia[];
  const total = parseInt(res.headers.get('x-wp-total') || String(items.length), 10);
  const totalPages = parseInt(res.headers.get('x-wp-totalpages') || '1', 10);
  return { items, total, totalPages };
}

export async function getCategories(): Promise<WPCategory[]> {
  return wpFetch<WPCategory[]>('/categories?per_page=100');
}

export const getPostBySlug = cache(async (slug: string): Promise<WPPost | null> => {
  const posts = await wpFetch<WPPost[]>(`/posts?_embed&slug=${encodeURIComponent(slug)}`);
  return posts[0] ?? null;
});

export async function getAllPageSlugs(): Promise<Array<{ slug: string; modified: string }>> {
  const items = await wpFetch<Array<{ slug: string; modified: string }>>(
    '/pages?per_page=100&_fields=slug,modified'
  );
  return items;
}

export async function getAllPostSlugs(): Promise<Array<{ slug: string; modified: string }>> {
  const items = await wpFetch<Array<{ slug: string; modified: string }>>(
    '/posts?per_page=100&_fields=slug,modified'
  );
  return items;
}

export interface SearchResultItem {
  id: number;
  title: string;
  url: string;
  type: string;
  subtype: string;
}

export async function searchWordPress(query: string, page = 1, perPage = 20): Promise<SearchResultItem[]> {
  if (!query.trim()) return [];
  return wpFetch<SearchResultItem[]>(
    `/search?search=${encodeURIComponent(query.trim())}&per_page=${perPage}&page=${page}`,
    60
  );
}
