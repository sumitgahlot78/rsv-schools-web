import type { Metadata } from 'next';
import { ResilientImage } from '@/components/ui/ResilientImage';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { RichContentRenderer } from '@/components/ui/RichContentRenderer';
import { getPostBySlug, proxyImageUrl, stripHtml } from '@/lib/wp-api';
import { parseWordPressContent } from '@/lib/content-parser';

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);
  if (!post) return { title: 'Article Not Found | RSV Group of Schools' };
  const title = stripHtml(post.title.rendered);
  return {
    title: `${title} | RSV Group of Schools`,
    description: stripHtml(post.content.rendered).slice(0, 155),
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);
  if (!post) notFound();

  const title = stripHtml(post.title.rendered);
  const parsed = parseWordPressContent(post.content.rendered);
  const featured = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const heroImg = featured ? proxyImageUrl(featured) : null;

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Campus Chronicle"
        title={title}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'News & Blog', href: '/blog' },
          { label: title },
        ]}
      />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E6EC] pb-5">
          <div className="flex items-center gap-2 text-sm text-[#525E70]">
            <Calendar className="w-4 h-4 text-[#A92332]" />
            <span>
              Published{' '}
              {new Date(post.date).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All News</span>
          </Link>
        </div>

        {heroImg && (
          <div className="relative aspect-[16/9] bg-[#172C50] border border-[#E2E6EC] overflow-hidden">
            <ResilientImage
              src={heroImg}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        )}

        <RichContentRenderer parsed={parsed} />
      </article>
    </div>
  );
}
