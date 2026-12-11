import { normalizeMediaUrl, proxyImageUrl, stripHtml } from '@/lib/wp-api';

export interface ParsedTable {
  headers: string[];
  rows: string[][];
}

export interface ParsedPdfLink {
  title: string;
  url: string;
}

export interface ParsedContent {
  headings: string[];
  paragraphs: string[];
  lists: string[][];
  tables: ParsedTable[];
  images: string[];
  pdfs: ParsedPdfLink[];
  iframes: string[];
  youtubeLinks: string[];
  plainText: string;
}

/**
 * Extracts structured semantic content from WordPress / Elementor HTML
 * while stripping Elementor wrapper divs, inline styles, and scripts.
 */
export function parseWordPressContent(html: string): ParsedContent {
  if (!html) {
    return {
      headings: [],
      paragraphs: [],
      lists: [],
      tables: [],
      images: [],
      pdfs: [],
      iframes: [],
      youtubeLinks: [],
      plainText: '',
    };
  }

  const cleanHtml = html
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '');

  // Headings
  const headings = [...cleanHtml.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)]
    .map((m) => stripHtml(m[1]))
    .filter((t) => t.length > 1);

  // Paragraphs (deduplicated & filtered)
  const rawParas = [...cleanHtml.matchAll(/<(p|div class="elementor-text-editor[^"]*")[^>]*>([\s\S]*?)<\/(p|div)>/gi)]
    .map((m) => stripHtml(m[2]))
    .filter((t) => t.length > 20);
  const paragraphs = [...new Set(rawParas)];

  // Lists
  const lists: string[][] = [];
  for (const ulMatch of cleanHtml.matchAll(/<(ul|ol)[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const items = [...ulMatch[2].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
      .map((li) => stripHtml(li[1]))
      .filter(Boolean);
    if (items.length > 0) lists.push(items);
  }

  // Tables
  const tables: ParsedTable[] = [];
  for (const tblMatch of cleanHtml.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/gi)) {
    const trs = [...tblMatch[1].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
    if (trs.length === 0) continue;
    const parsedRows = trs.map((tr) =>
      [...tr[1].matchAll(/<(th|td)[^>]*>([\s\S]*?)<\/\1>/gi)].map((cell) => stripHtml(cell[2]))
    );
    const hasTh = /<th\b/i.test(trs[0][1]);
    const headers = hasTh ? parsedRows[0] : [];
    const rows = hasTh ? parsedRows.slice(1) : parsedRows;
    if (rows.length > 0 || headers.length > 0) {
      tables.push({ headers, rows });
    }
  }

  // Images
  const images = [...cleanHtml.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)]
    .map((m) => normalizeMediaUrl(m[1]))
    .filter(
      (u) =>
        u.startsWith('http') &&
        !u.includes('elementor/assets/images/placeholder.png') &&
        !u.startsWith('data:')
    )
    .map((u) => proxyImageUrl(u));

  // PDF Links
  const pdfMap = new Map<string, string>();
  for (const aMatch of cleanHtml.matchAll(/<a[^>]+href=["']([^"']+\.pdf[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const url = normalizeMediaUrl(aMatch[1]);
    const label = stripHtml(aMatch[2]) || url.split('/').pop() || 'Document (PDF)';
    if (!pdfMap.has(url)) {
      pdfMap.set(url, label);
    }
  }
  const pdfs: ParsedPdfLink[] = [...pdfMap.entries()].map(([url, title]) => ({ title, url }));

  // Iframes (Google Maps, etc.)
  const iframes = [...cleanHtml.matchAll(/<iframe[^>]+src=["']([^"']+)["']/gi)]
    .map((m) => m[1])
    .filter((u) => u.startsWith('http'));

  // YouTube Links
  const youtubeLinks = [
    ...new Set(
      [...cleanHtml.matchAll(/https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/gi)].map(
        (m) => `https://www.youtube.com/embed/${m[1]}`
      )
    ),
  ];

  return {
    headings: [...new Set(headings)],
    paragraphs,
    lists,
    tables,
    images: [...new Set(images)],
    pdfs,
    iframes: [...new Set(iframes)],
    youtubeLinks,
    plainText: stripHtml(cleanHtml),
  };
}
