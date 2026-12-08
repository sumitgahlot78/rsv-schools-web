import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Users, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'RSV Alumni Network | RSV Group of Schools, Bikaner',
  description:
    'Connect with the RSV Group of Schools Alumni community, watch Alumni Meet 2025 highlights, and access the Alumni Portal.',
};

export default function AlumniPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Alumni Network"
        title="RSV Alumni Community"
        description="Celebrating generations of RSVians across India and around the world since 1959."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'RSV Alumni' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#E2E6EC] p-6 sm:p-10">
          <div className="lg:col-span-7 aspect-video bg-[#0E1C36] overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/Ih2zxfbOUkw"
              title="RSV Alumni Meet 2025"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A92332]">
              <Users className="w-4 h-4" />
              <span>Alumni Meet 2025</span>
            </div>
            <h2 className="font-serif-display text-3xl font-semibold text-[#172C50]">
              Reconnect with Your Alma Mater
            </h2>
            <p className="text-sm sm:text-base text-[#525E70] leading-relaxed">
              The first-ever Alumni Meet of RSV Group of Schools brought
              together former students, faculty, and leadership in Bikaner.
              Access the dedicated Alumni Portal or reach out to our office to
              update your alumni profile.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SCHOOL_CONTACT.alumniPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
              >
                <span>Open Alumni Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 border border-[#E2E6EC] hover:border-[#172C50] text-[#172C50] text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
              >
                <span>Contact Alumni Desk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
