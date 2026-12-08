import type { Metadata } from 'next';
import Link from 'next/link';
import { Search as SearchIcon, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { searchWordPress, stripHtml } from '@/lib/wp-api';

export const metadata: Metadata = {
  title: 'Search | RSV Group of Schools, Bikaner',
  description: 'Search pages, circulars, academics, and news across RSV Group of Schools.',
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const results = q.trim() ? await searchWordPress(q.trim()) : [];

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Site Search"
        title="Search RSV School"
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

        {q.trim() && (
          <div className="space-y-4">
            <p className="text-sm text-[#525E70]">
              Showing {results.length} results for <strong className="text-[#172C50]">&ldquo;{q}&rdquo;</strong>
            </p>
            {results.length === 0 ? (
              <div className="bg-white border border-[#E2E6EC] p-8 text-center text-[#525E70]">
                No matching pages or posts found.
              </div>
            ) : (
              <div className="bg-white border border-[#E2E6EC] divide-y divide-[#E2E6EC]">
                {results.map((item) => {
                  const slugPath = item.url
                    .replace(/^https?:\/\/[^/]+/, '')
                    .replace(/\/$/, '') || '/';
                  const targetHref =
                    item.subtype === 'post' ? `/blog${slugPath}` : slugPath;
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
            )}
          </div>
        )}
      </div>
    </div>
  );
}
