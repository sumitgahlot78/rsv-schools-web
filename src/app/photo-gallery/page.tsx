import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { GalleryClient } from '@/components/gallery/GalleryClient';
import {
  extractImagesFromHtml,
  getMediaPage,
  getPageBySlug,
  normalizeMediaUrl,
  stripHtml,
} from '@/lib/wp-api';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Photo Gallery | RSV Group of Schools, Bikaner',
  description:
    'Explore campus life, cultural celebrations, laboratories, sports events, and student activities at RSV Group of Schools.',
};

export default async function PhotoGalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const currentPage = Math.max(1, parseInt(pageParam || '1', 10) || 1);

  const mediaRes = await getMediaPage(currentPage, 24, 'image/jpeg').catch(() => ({
    items: [],
    total: 0,
    totalPages: 1,
  }));

  let items = mediaRes.items.map((m) => ({
    id: m.id,
    url: normalizeMediaUrl(m.source_url),
    title: stripHtml(m.title.rendered) || 'Campus Moment',
  }));

  if (items.length === 0) {
    const galleryPage = await getPageBySlug('photo-gallery').catch(() => null);
    const pageImgs = extractImagesFromHtml(galleryPage?.content.rendered || '');
    items = pageImgs.map((url, idx) => ({
      id: idx + 1,
      url,
      title: `RSV Campus Moment ${idx + 1}`,
    }));
  }

  const totalDisplay = mediaRes.total || items.length;

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Visual Archive"
        title="Campus Photo Gallery"
        description={`Browse ${totalDisplay} curated photographs from campus events, sports meets, and student activities.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Photo Gallery' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <GalleryClient items={items} />

        {mediaRes.totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {currentPage > 1 && (
              <Link
                href={`/photo-gallery?page=${currentPage - 1}`}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-white border border-[#E2E6EC] text-[#172C50] hover:border-[#A92332]"
              >
                Previous
              </Link>
            )}
            <span className="px-4 py-2 text-xs font-semibold text-[#525E70]">
              Page {currentPage} of {mediaRes.totalPages}
            </span>
            {currentPage < mediaRes.totalPages && (
              <Link
                href={`/photo-gallery?page=${currentPage + 1}`}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#172C50] text-white hover:bg-[#A92332]"
              >
                Next
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
