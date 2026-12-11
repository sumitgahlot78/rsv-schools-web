import type { Metadata } from 'next';
import Link from 'next/link';
import { Search as SearchIcon, ArrowUpRight, FileText, Download } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { searchWordPress, stripHtml } from '@/lib/wp-api';
import { OFFICIAL_DOCUMENTS } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Search | RSV Group of Schools, Bikaner',
  description: 'Search pages, circulars, admissions, academics, and official PDFs across RSV Group of Schools.',
  alternates: { canonical: '/search' },
  robots: { index: false, follow: true },
};

const QUICK_SUGGESTIONS = [
  'Admission',
  'CBSE',
  'Fee Structure',
  'Circulars',
  'Campus',
  'Sports',
  'Book List',
  'Mandatory Disclosure',
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const trimmed = q.trim();
  const results = trimmed ? await searchWordPress(trimmed).catch(() => []) : [];
  const matchingDocs = trimmed
    ? OFFICIAL_DOCUMENTS.filter(
        (d) =>
          d.title.toLowerCase().includes(trimmed.toLowerCase()) ||
          d.category.toLowerCase().includes(trimmed.toLowerCase())
      )
    : [];

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Site Search"
        title="Search RSV School"
        description="Find school pages, admission details, facilities, circulars, and official PDF disclosures."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Search' },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <form action="/search" method="GET" className="flex gap-3">
          <div className="relative flex-1">
            <SearchIcon className="w-4 h-4 text-[#525E70] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              aria-label="Search RSV School"
              placeholder="Search admissions, CBSE, labs, sports, circulars..."
              className="w-full bg-white border border-[#E2E6EC] pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <button
            type="submit"
            className="bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.16em] px-6 transition-colors"
          >
            Search
          </button>
        </form>

        {/* Quick Search Suggestions */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#525E70] mr-1">
            Popular:
          </span>
          {QUICK_SUGGESTIONS.map((term) => (
            <Link
              key={term}
              href={`/search?q=${encodeURIComponent(term)}`}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E2E6EC] text-[#172C50] hover:border-[#A92332] hover:text-[#A92332] transition-colors"
            >
              {term}
            </Link>
          ))}
        </div>

        {trimmed && (
          <div className="space-y-8">
            <p className="text-sm text-[#525E70]">
              Found <strong className="text-[#172C50]">{results.length}</strong> pages &amp;{' '}
              <strong className="text-[#172C50]">{matchingDocs.length}</strong> official PDFs for{' '}
              <strong className="text-[#172C50]">&ldquo;{trimmed}&rdquo;</strong>
            </p>

            {matchingDocs.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#A92332]">
                  Matching Official PDFs
                </h2>
                <div className="bg-white border border-[#E2E6EC] divide-y divide-[#E2E6EC]">
                  {matchingDocs.map((doc) => (
                    <a
                      key={doc.url}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 hover:bg-[#FAF8F5] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-[#A92332]" />
                        <div>
                          <p className="text-sm font-semibold text-[#172C50] group-hover:text-[#A92332]">
                            {doc.title}
                          </p>
                          <span className="text-[11px] uppercase tracking-[0.14em] text-[#525E70]">
                            {doc.category} · PDF
                          </span>
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332]" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {results.length === 0 && matchingDocs.length === 0 ? (
              <div className="bg-white border border-[#E2E6EC] p-8 text-center text-[#525E70] space-y-2">
                <p>No matching pages or documents were found for &ldquo;{trimmed}&rdquo;.</p>
                <p className="text-xs">
                  Try searching for &ldquo;Admission&rdquo;, &ldquo;Fee&rdquo;, &ldquo;CBSE&rdquo;, or browse{' '}
                  <Link href="/mandatory-public-disclosure" className="text-[#A92332] underline">
                    Mandatory Public Disclosure
                  </Link>
                  .
                </p>
              </div>
            ) : (
              results.length > 0 && (
                <div className="bg-white border border-[#E2E6EC] divide-y divide-[#E2E6EC]">
                  {results.map((item) => {
                    const slugPath =
                      item.url.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') || '/';
                    const targetHref = item.subtype === 'post' ? `/blog${slugPath}` : slugPath;
                    return (
                      <Link
                        key={item.id}
                        href={targetHref}
                        className="flex items-center justify-between p-5 hover:bg-[#FAF8F5] transition-colors group"
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A92332]">
                            {item.subtype}
                          </span>
                          <h3 className="font-serif-display text-2xl font-semibold text-[#172C50] group-hover:text-[#A92332]">
                            {stripHtml(item.title)}
                          </h3>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332]" />
                      </Link>
                    );
                  })}
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
