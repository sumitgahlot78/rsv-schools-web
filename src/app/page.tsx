import type { Metadata } from 'next';
import React from 'react';
import {
  extractImagesFromHtml,
  getMediaPage,
  getPagesBySlugs,
  getPagesCount,
  getPosts,
  proxyImageUrl,
  stripHtml,
} from '@/lib/wp-api';
import {
  HomeClient,
  type HomeNewsItem,
  type LeadershipProfile,
} from '@/components/home/HomeClient';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export const revalidate = 300;

export default async function HomePage() {
  const [pagesMap, totalPagesCount, postsRes, mediaRes, pdfRes] = await Promise.all([
    getPagesBySlugs([
      'home',
      'about',
      'founders-message',
      'cmds-message',
      'ceos-message',
      'directors-message-academics',
      'school-building',
      'laboratories',
      'auditoriums',
      'sports',
      'digital-class',
      'soft-play-area',
      'music',
      'fun-and-learn',
    ]),
    getPagesCount().catch(() => 51),
    getPosts(1, 5).catch(() => ({ items: [], total: 0, totalPages: 1 })),
    getMediaPage(1, 30, 'image/jpeg').catch(() => ({ items: [], total: 0, totalPages: 1 })),
    getMediaPage(1, 100, 'application/pdf').catch(() => ({ items: [], total: 43, totalPages: 1 })),
  ]);

  const homeImages = extractImagesFromHtml(pagesMap['home']?.content.rendered || '');
  const aboutImages = extractImagesFromHtml(pagesMap['about']?.content.rendered || '');

  const heroImage =
    homeImages.find((u) => u.includes('85-scaled')) ||
    homeImages[1] ||
    proxyImageUrl('https://rsvschools.com/wp-content/uploads/2026/02/85-scaled.jpg');

  const aboutImage =
    aboutImages[0] ||
    proxyImageUrl('https://rsvschools.com/wp-content/uploads/2026/02/rsv-school-1-768x576.jpg');

  const buildLeader = (
    slug: string,
    role: string,
    name: string,
    fallbackImg: string,
    quote?: string
  ): LeadershipProfile => {
    const page = pagesMap[slug];
    const imgs = extractImagesFromHtml(page?.content.rendered || '');
    const rawText = stripHtml(page?.content.rendered || '');
    const cleaned = rawText
      .replace(/^(FOUNDER'S MESSAGE|CMD'S MESSAGE|CEO'S MESSAGE|MD'S Message)\s*/i, '')
      .trim();

    return {
      role,
      name,
      quote: quote || '',
      message: cleaned.slice(0, 420) + (cleaned.length > 420 ? '…' : ''),
      image: imgs[0] || proxyImageUrl(fallbackImg),
      href: `/${slug}`,
    };
  };

  const leadership: LeadershipProfile[] = [
    buildLeader(
      'founders-message',
      'Founder',
      'Late Shri Ram Narayan Swami',
      'https://rsvschools.com/wp-content/uploads/2026/02/IMG_3315-768x1024.jpg',
      '“Education is not just about acquiring knowledge, but about shaping character and nurturing the spirit.”'
    ),
    buildLeader(
      'cmds-message',
      'CMD',
      'Subhash Swami',
      'https://rsvschools.com/wp-content/uploads/2026/02/cmd-768x512.jpg',
      '“Our vision has always been to provide an education that goes beyond textbooks.”'
    ),
    buildLeader(
      'ceos-message',
      'CEO',
      'Aditya Swami',
      'https://rsvschools.com/wp-content/uploads/2026/02/ceo-768x1152.jpg',
      '“Education is the kindling of a flame, not the filling of a vessel.” — APJ Abdul Kalam'
    ),
    buildLeader(
      'directors-message-academics',
      'Academic Director (MD)',
      'Smt. Nidhi Swami',
      'https://rsvschools.com/wp-content/uploads/2026/02/md-768x1152.jpg',
      '“Education is not the learning of facts, but the training of the mind to think.” — Swami Vivekananda ji'
    ),
  ];

  const facilityImg = (slug: string, fallback: string) =>
    extractImagesFromHtml(pagesMap[slug]?.content.rendered || '')[0] || proxyImageUrl(fallback);

  const facilities = [
    {
      title: 'School Building',
      subtitle: 'JNV Colony Campus',
      image: facilityImg('school-building', 'https://rsvschools.com/wp-content/uploads/2026/02/85-scaled.jpg'),
      href: '/school-building',
    },
    {
      title: 'Science & IT Labs',
      subtitle: 'Physics · Chemistry · Biology · AI',
      image: facilityImg('laboratories', 'https://rsvschools.com/wp-content/uploads/2026/02/IMG_1335.jpg'),
      href: '/laboratories',
    },
    {
      title: 'Auditoriums',
      subtitle: 'Seminars & Cultural Events',
      image: facilityImg('auditoriums', 'https://rsvschools.com/wp-content/uploads/2026/02/auditorium-scaled.jpg'),
      href: '/auditoriums',
    },
    {
      title: 'Sports & Athletics',
      subtitle: 'National · State · District',
      image: facilityImg('sports', 'https://rsvschools.com/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-13-at-8.54.42-AM-2.jpeg'),
      href: '/sports',
    },
    {
      title: 'Digital Classrooms',
      subtitle: 'SMART Board Learning',
      image: facilityImg('digital-class', 'https://rsvschools.com/wp-content/uploads/2026/02/academic-block-scaled.jpg'),
      href: '/digital-class',
    },
    {
      title: 'Soft Play Area',
      subtitle: 'Pre-Primary Wing',
      image: facilityImg('soft-play-area', 'https://rsvschools.com/wp-content/uploads/2025/06/Soft-Play-Area-scaled-1.jpg'),
      href: '/soft-play-area',
    },
    {
      title: 'Music & Performing Arts',
      subtitle: 'Creative Expression',
      image: facilityImg('music', 'https://rsvschools.com/wp-content/uploads/2026/02/music-instrument-2-scaled.jpg'),
      href: '/music',
    },
    {
      title: 'Fun & Learn',
      subtitle: 'Activity-Based Growth',
      image: facilityImg('fun-and-learn', 'https://rsvschools.com/wp-content/uploads/2026/02/DSC_6801-2-scaled.jpg'),
      href: '/fun-and-learn',
    },
  ];

  const initiatives = [
    {
      title: 'Industry Expert Program',
      tag: 'RSV New Initiative',
      description:
        "A dedicated initiative designed to enhance students' preparedness for industry employment through direct interaction with domain experts.",
      href: '/industry-expert-program',
    },
    {
      title: 'A Gateway to IMA / NDA',
      tag: 'Defence Pathway',
      description:
        'Structured guidance, discipline, and mentorship preparing aspiring students for Indian Military Academy and National Defence Academy pathways.',
      href: '/a-gateway-to-ima',
    },
    {
      title: 'Industry Exposures',
      tag: 'Experiential Learning',
      description:
        'Real-world industrial visits and geopolitical awareness sessions connecting classroom concepts with modern enterprise.',
      href: '/industry-exposures',
    },
  ];

  const news: HomeNewsItem[] = postsRes.items.slice(0, 4).map((post) => {
    const embeddedMedia = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    const contentImgs = extractImagesFromHtml(post.content.rendered);
    const contentText = stripHtml(post.content.rendered);
    return {
      id: post.id,
      slug: post.slug,
      title: stripHtml(post.title.rendered),
      date: post.date,
      image: embeddedMedia ? proxyImageUrl(embeddedMedia) : contentImgs[0] || heroImage,
      excerpt: contentText.slice(0, 140),
    };
  });

  const galleryImages = mediaRes.items
    .map((m) => proxyImageUrl(m.source_url))
    .filter((url) => url && !url.includes('WhatsApp-Image-2026-05'))
    .slice(0, 8);

  const boardResults = [
    {
      label: 'Class X CBSE Board Result',
      image: proxyImageUrl(
        'https://rsvschools.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-26-at-10.54.18-AM.jpeg'
      ),
    },
    {
      label: 'Class XII CBSE Board Result',
      image: proxyImageUrl(
        'https://rsvschools.com/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-25-at-2.34.00-PM-2.jpeg'
      ),
    },
  ];

  return (
    <HomeClient
      heroImage={heroImage}
      aboutImage={aboutImage}
      leadership={leadership}
      facilities={facilities}
      initiatives={initiatives}
      news={news}
      galleryImages={galleryImages}
      boardResults={boardResults}
      totalPagesCount={totalPagesCount || 51}
      totalPdfCount={pdfRes.total}
    />
  );
}
