import type { Metadata } from 'next';
import { ResilientImage } from '@/components/ui/ResilientImage';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowRight, Download, FileText } from 'lucide-react';
import { PageHero, type BreadcrumbItem } from '@/components/ui/PageHero';
import { RichContentRenderer } from '@/components/ui/RichContentRenderer';
import {
  getAllPageSlugs,
  getPageBySlug,
  getPostBySlug,
  stripHtml,
} from '@/lib/wp-api';
import { parseWordPressContent } from '@/lib/content-parser';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export const revalidate = 300;

const LEADERSHIP_SLUGS = new Set([
  'founders-message',
  'cmds-message',
  'ceos-message',
  'directors-message-academics',
]);

const ABOUT_SLUGS = new Set(['about', 'our-mission', 'our-vision']);

const CAMPUS_SLUGS = new Set([
  'school-campus',
  'school-building',
  'laboratories',
  'digital-class',
  'library',
  'auditoriums',
  'music',
  'soft-play-area',
  'fun-and-learn',
  'sports',
  'beyond-academics',
  'life-at-rsv',
]);

const ACADEMICS_SLUGS = new Set([
  'accomplishment-academics',
  'curriculum',
  'courses',
  'career-counsling',
  'academics-2',
  'sports-achievements',
  'enrichment-programs',
  'industry-exposures',
  'industry-expert-program',
  'global-conflicts-international-borders',
  'a-gateway-to-ima',
  'accomplishment',
]);

const ADMISSIONS_SLUGS = new Set([
  'procedure',
  'fee-structure',
  'book-list-2025-26',
  'prospectus',
  'admission',
  'admissions',
]);

const CALENDAR_SLUGS = new Set([
  'school-calendar',
  'holiday-calendar',
  'activity-calendar',
]);

function getSectionMeta(slug: string): {
  eyebrow: string;
  breadcrumbs: BreadcrumbItem[];
  relatedLinks: Array<{ label: string; href: string }>;
} {
  if (LEADERSHIP_SLUGS.has(slug)) {
    return {
      eyebrow: 'Institutional Leadership',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'About RSV', href: '/about' },
      ],
      relatedLinks: [
        { label: "Founder's Message", href: '/founders-message' },
        { label: "CMD's Message", href: '/cmds-message' },
        { label: "CEO's Message", href: '/ceos-message' },
        { label: "MD's Message", href: '/directors-message-academics' },
        { label: 'About RSV Group', href: '/about' },
      ],
    };
  }
  if (ABOUT_SLUGS.has(slug)) {
    return {
      eyebrow: 'About RSV Group',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'About RSV', href: '/about' },
      ],
      relatedLinks: [
        { label: 'About RSV Group', href: '/about' },
        { label: 'Our Mission', href: '/our-mission' },
        { label: 'Our Vision', href: '/our-vision' },
        { label: "Founder's Message", href: '/founders-message' },
        { label: "CMD's Message", href: '/cmds-message' },
      ],
    };
  }
  if (CAMPUS_SLUGS.has(slug)) {
    return {
      eyebrow: 'Life at RSV · Campus & Facilities',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Campus Life', href: '/school-campus' },
      ],
      relatedLinks: [
        { label: 'School Campus', href: '/school-campus' },
        { label: 'School Building', href: '/school-building' },
        { label: 'Laboratories', href: '/laboratories' },
        { label: 'Digital Classrooms', href: '/digital-class' },
        { label: 'Library', href: '/library' },
        { label: 'Auditoriums', href: '/auditoriums' },
        { label: 'Sports', href: '/sports' },
        { label: 'Music', href: '/music' },
        { label: 'Soft Play Area', href: '/soft-play-area' },
        { label: 'Fun & Learn', href: '/fun-and-learn' },
        { label: 'Beyond Academics', href: '/beyond-academics' },
      ],
    };
  }
  if (ADMISSIONS_SLUGS.has(slug)) {
    return {
      eyebrow: 'Admissions & Fees',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Admissions', href: '/procedure' },
      ],
      relatedLinks: [
        { label: 'Admission Procedure', href: '/procedure' },
        { label: 'Online Admission Form', href: '/aadmission-form' },
        { label: 'Fee Structure', href: '/fee-structure' },
        { label: 'Pay Fee Online', href: '/pay-fee' },
        { label: 'Book List 2026–27', href: '/book-list-2025-26' },
        { label: 'Prospectus', href: '/prospectus' },
      ],
    };
  }
  if (CALENDAR_SLUGS.has(slug)) {
    return {
      eyebrow: 'Academic Schedule',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/mandatory-public-disclosure' },
      ],
      relatedLinks: [
        { label: 'School Calendar', href: '/school-calendar' },
        { label: 'Holiday Calendar', href: '/holiday-calendar' },
        { label: 'Activity Calendar', href: '/activity-calendar' },
        { label: 'Mandatory Disclosure', href: '/mandatory-public-disclosure' },
      ],
    };
  }
  return {
    eyebrow: ACADEMICS_SLUGS.has(slug) ? 'Academics & Accomplishments' : 'RSV Group of Schools',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Academics', href: '/accomplishment-academics' },
    ],
    relatedLinks: [
      { label: 'Academic Overview', href: '/accomplishment-academics' },
      { label: 'Curriculum', href: '/curriculum' },
      { label: 'Courses & Streams', href: '/courses' },
      { label: 'Career Counselling', href: '/career-counsling' },
      { label: 'Sports Achievements', href: '/sports-achievements' },
      { label: 'Enrichment Programs', href: '/enrichment-programs' },
      { label: 'Industry Expert Program', href: '/industry-expert-program' },
      { label: 'A Gateway to IMA', href: '/a-gateway-to-ima' },
    ],
  };
}

export async function generateStaticParams() {
  try {
    const pages = await getAllPageSlugs();
    const dedicated = new Set([
      'home',
      'aadmission-form',
      'pay-fee',
      'mandatory-public-disclosure',
      'careers',
      'contact-us',
      'blog',
      'photo-gallery',
      'rsv-alumni',
    ]);
    return pages
      .filter((p) => !dedicated.has(p.slug))
      .map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug).catch(() => null);
  if (!page) return { title: 'RSV Group of Schools, Bikaner' };
  const title = stripHtml(page.title.rendered);
  const desc = stripHtml(page.content.rendered).slice(0, 155);
  return {
    title: `${title} | RSV Group of Schools, Bikaner`,
    description: desc || `${title} — RSV Group of Schools, Bikaner (CBSE Affiliation No. 1730214).`,
    alternates: {
      canonical: `/${slug}`,
    },
  };
}

export default async function DynamicWpPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === 'home' || slug === 'newpage') redirect('/');
  if (slug === 'alumni') redirect('/rsv-alumni');

  const page = await getPageBySlug(slug).catch(() => null);
  if (!page) {
    const post = await getPostBySlug(slug).catch(() => null);
    if (post) redirect(`/blog/${post.slug}`);
    notFound();
  }

  const title = stripHtml(page.title.rendered);
  const parsed = parseWordPressContent(page.content.rendered);
  const meta = getSectionMeta(slug);
  const isLeadership = LEADERSHIP_SLUGS.has(slug);
  const portrait = isLeadership ? parsed.images[0] : null;

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow={meta.eyebrow}
        title={title}
        breadcrumbs={[...meta.breadcrumbs, { label: title }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-10">
            {isLeadership && portrait && (
              <div className="bg-white border border-[#E2E6EC] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <div className="relative w-48 aspect-[3/4] bg-[#172C50] shrink-0 border-b-4 border-[#A92332] overflow-hidden">
                  <ResilientImage
                    src={portrait}
                    alt={title}
                    fill
                    className="object-cover object-top"
                    sizes="192px"
                  />
                </div>
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#A92332]">
                    RSV Group of Schools · Leadership
                  </span>
                  <h2 className="font-serif-display text-3xl font-semibold text-[#172C50]">
                    {title}
                  </h2>
                  <p className="text-sm text-[#525E70]">
                    CBSE Affiliation No. {SCHOOL_CONTACT.cbseAffiliation} · Est. 1959
                  </p>
                </div>
              </div>
            )}

            <RichContentRenderer
              parsed={parsed}
              showImages={!isLeadership}
              emptyFallbackText={`Information for ${title} is maintained by RSV Group of Schools. Please contact ${SCHOOL_CONTACT.admissionPhone} for details.`}
            />

            {slug === 'prospectus' && (
              <div className="bg-white border border-[#E2E6EC] p-6 sm:p-8 flex flex-wrap gap-4">
                <a
                  href={SCHOOL_CONTACT.prospectusPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Main Prospectus (PDF)</span>
                  <Download className="w-4 h-4" />
                </a>
                <a
                  href={SCHOOL_CONTACT.prePrimaryProspectusPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#172C50] text-[#172C50] hover:bg-[#172C50] hover:text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Pre-Primary Brochure (PDF)</span>
                  <Download className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          {/* Contextual Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E2E6EC] p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#A92332]">
                Explore Section
              </h3>
              <ul className="divide-y divide-[#E2E6EC]">
                {meta.relatedLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`py-3 flex items-center justify-between text-sm transition-colors ${
                        item.href === `/${slug}`
                          ? 'font-bold text-[#A92332]'
                          : 'font-medium text-[#172C50] hover:text-[#A92332]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-60" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#172C50] text-white p-6 border-t-4 border-[#A92332] space-y-3">
              <h3 className="font-serif-display text-2xl font-semibold">
                Admissions 2026–27
              </h3>
              <p className="text-sm text-white/80">
                Open for Nursery to Class IX &amp; Class XI (All Streams).
              </p>
              <Link
                href="/aadmission-form"
                className="inline-flex items-center gap-2 bg-[#A92332] hover:bg-[#881A27] text-white text-xs font-bold uppercase tracking-[0.15em] px-5 py-3 transition-colors"
              >
                <span>Apply Online</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
