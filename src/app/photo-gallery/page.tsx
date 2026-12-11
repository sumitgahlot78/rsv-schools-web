import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { GalleryClient, type GalleryItem } from '@/components/gallery/GalleryClient';
import {
  extractImagesFromHtml,
  getMediaPage,
  getPageBySlug,
  normalizeMediaUrl,
  stripHtml,
} from '@/lib/wp-api';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Photo Gallery | RSV Group of Schools, Bikaner',
  description:
    'Explore campus life, cultural celebrations, laboratories, sports events, and student activities at RSV Group of Schools.',
  alternates: { canonical: '/photo-gallery' },
};

const VERIFIED_CAMPUS_PHOTOS = [
  { url: 'https://rsvschools.com/wp-content/uploads/2026/02/85-scaled.jpg', title: 'RSV School Main Campus' },
  { url: 'https://rsvschools.com/wp-content/uploads/2026/02/rsv-school-1-768x576.jpg', title: 'JNV Colony Campus' },
  { url: 'https://rsvschools.com/wp-content/uploads/2026/02/academic-block-scaled.jpg', title: 'Academic Block' },
  { url: 'https://rsvschools.com/wp-content/uploads/2026/02/auditorium-scaled.jpg', title: 'School Auditorium' },
  { url: 'https://rsvschools.com/wp-content/uploads/2026/02/IMG_1335.jpg', title: 'Science & IT Laboratories' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/Chemistry-lab-01-Copy-1024x1024-1.jpg', title: 'Chemistry Laboratory' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/Biology-lab-02-Copy-2048x2048-1-1024x1024.jpg', title: 'Biology Laboratory' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/IT-Lab-1-1024x1024-1.jpg', title: 'IT & Computer Lab' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/Digital-Classrooms-02-1024x683-1.jpg', title: 'Digital Smart Classrooms' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/Soft-Play-Area-scaled-1.jpg', title: 'Pre-Primary Soft Play Area' },
  { url: 'https://rsvschools.com/wp-content/uploads/2026/02/music-instrument-2-scaled.jpg', title: 'Music & Performing Arts' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/primary-play-ground-1024x575-1.jpg', title: 'Primary Playground' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/play-ground-1024x575-1.jpg', title: 'Sports Ground' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/ASSEMBLY-NEW-1024x683-1.jpg', title: 'Morning School Assembly' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/DANCE-CLASS-1-scaled-1-600x400.jpg', title: 'Dance & Cultural Class' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/CHESS-scaled-1-600x400.jpg', title: 'Chess & Indoor Sports' },
  { url: 'https://rsvschools.com/wp-content/uploads/2025/06/HAWAN-1-scaled-1-600x400.jpg', title: 'Vedic Havan & Values' },
  { url: 'https://rsvschools.com/wp-content/uploads/2026/02/DSC_6801-2-scaled.jpg', title: 'Student Activities' },
];

export default async function PhotoGalleryPage() {
  const [mediaRes, galleryPage] = await Promise.all([
    getMediaPage(1, 100, 'image/jpeg').catch(() => ({
      items: [],
      total: 0,
      totalPages: 1,
    })),
    getPageBySlug('photo-gallery').catch(() => null),
  ]);

  let items: GalleryItem[] = mediaRes.items.map((m) => ({
    id: m.id,
    url: normalizeMediaUrl(m.source_url),
    title: stripHtml(m.title.rendered) || 'Campus Moment',
  }));

  if (items.length === 0 && galleryPage) {
    const pageImgs = extractImagesFromHtml(galleryPage.content.rendered || '');
    items = pageImgs.map((url, idx) => ({
      id: idx + 1,
      url,
      title: `RSV Campus Moment ${idx + 1}`,
    }));
  }

  if (items.length === 0) {
    items = VERIFIED_CAMPUS_PHOTOS.map((p, idx) => ({
      id: idx + 1,
      url: p.url,
      title: p.title,
    }));
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Visual Archive"
        title="Campus Photo Gallery"
        description={`Browse ${items.length} curated photographs from campus events, sports meets, and student activities.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Photo Gallery' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <GalleryClient items={items} />
      </div>
    </div>
  );
}
