import type { Metadata } from 'next';
import { ResilientImage } from '@/components/ui/ResilientImage';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import {
  extractImagesFromHtml,
  getCategories,
  getPosts,
  proxyImageUrl,
  stripHtml,
} from '@/lib/wp-api';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'News, Events & Achievements | RSV Group of Schools, Bikaner',
  description:
    'Latest campus news, cultural events, sports meet highlights, and student achievements at RSV Group of Schools.',
  alternates: { canonical: '/blog' },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const currentPage = Math.max(1, parseInt(pageParam || '1', 10) || 1);

  const [postsRes, categories] = await Promise.all([
    getPosts(currentPage, 9).catch(() => ({ items: [], total: 0, totalPages: 1 })),
    getCategories().catch(() => []),
  ]);

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Campus Chronicle"
        title="News, Events &amp; Achievements"
        description="Stories, celebrations, and milestones from across the RSV Group of Schools community."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'News & Blog' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E6EC] pb-5">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#525E70] mr-2">
              Categories:
            </span>
            {categories.map((cat) => (
              <span
                key={cat.id}
                className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E2E6EC] text-[#172C50]"
              >
                {cat.name} ({cat.count})
              </span>
            ))}
          </div>
        )}

        {postsRes.items.length === 0 ? (
          <div className="bg-white border border-[#E2E6EC] p-12 text-center text-[#525E70]">
            No news articles found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {postsRes.items.map((post) => {
              const featured = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
              const contentImg = extractImagesFromHtml(post.content.rendered)[0];
              const image = featured
                ? proxyImageUrl(featured)
                : contentImg || proxyImageUrl('https://rsvschools.com/wp-content/uploads/2026/02/85-scaled.jpg');
              const excerpt = stripHtml(post.content.rendered).slice(0, 160);

              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white border border-[#E2E6EC] hover:border-[#172C50] transition-colors flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#172C50] overflow-hidden">
                    <ResilientImage
                      src={image}
                      alt={stripHtml(post.title.rendered)}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-[#525E70]">
                        <Calendar className="w-3.5 h-3.5 text-[#A92332]" />
                        <span>
                          {new Date(post.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <h2 className="font-serif-display text-2xl font-bold text-[#172C50] group-hover:text-[#A92332] transition-colors leading-snug">
                        {stripHtml(post.title.rendered)}
                      </h2>
                      {excerpt && (
                        <p className="text-sm text-[#525E70] line-clamp-3 leading-relaxed">
                          {excerpt}
                        </p>
                      )}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#A92332]">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {postsRes.totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 pt-4">
            {Array.from({ length: postsRes.totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={`/blog?page=${p}`}
                className={`px-4 py-2 text-xs font-bold border ${
                  p === currentPage
                    ? 'bg-[#172C50] text-white border-[#172C50]'
                    : 'bg-white text-[#172C50] border-[#E2E6EC] hover:border-[#A92332]'
                }`}
              >
                {p}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
