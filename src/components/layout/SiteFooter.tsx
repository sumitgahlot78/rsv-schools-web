import React from 'react';
import Link from 'next/link';
import { ResilientImage } from '@/components/ui/ResilientImage';
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Instagram,
  Facebook,
  ArrowUpRight,
} from 'lucide-react';
import { OFFICIAL_DOCUMENTS, SCHOOL_CONTACT } from '@/lib/navigation';

export function SiteFooter() {
  return (
    <footer className="bg-[#0E1C36] text-white border-t-4 border-[#A92332]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Institutional Identity */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 bg-white p-1 flex items-center justify-center shrink-0">
                <ResilientImage
                  src={SCHOOL_CONTACT.logoUrl}
                  alt="RSV Group of Schools Official Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-white">
                  {SCHOOL_CONTACT.name}
                </h3>
                <p className="text-xs uppercase tracking-[0.16em] text-white/65">
                  CBSE Affiliation No. {SCHOOL_CONTACT.cbseAffiliation}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/75 leading-relaxed">
              Operating under {SCHOOL_CONTACT.society}, RSV Group of Schools in
              Bikaner is committed to academic rigour, moral values, and
              all-round holistic growth from Nursery to Class XII.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={SCHOOL_CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RSV School on Instagram"
                className="w-9 h-9 border border-white/20 flex items-center justify-center hover:bg-[#A92332] hover:border-[#A92332] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SCHOOL_CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RSV School on Facebook"
                className="w-9 h-9 border border-white/20 flex items-center justify-center hover:bg-[#A92332] hover:border-[#A92332] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SCHOOL_CONTACT.alumniPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] border border-white/20 px-3.5 py-2 hover:bg-white hover:text-[#172C50] transition-colors"
              >
                <span>Alumni Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Institution
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link href="/about" className="hover:text-white transition-colors">About RSV</Link></li>
              <li><Link href="/accomplishment-academics" className="hover:text-white transition-colors">Academics</Link></li>
              <li><Link href="/school-campus" className="hover:text-white transition-colors">Campus &amp; Facilities</Link></li>
              <li><Link href="/sports-achievements" className="hover:text-white transition-colors">Achievements</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">News &amp; Events</Link></li>
            </ul>
          </div>

          {/* Admissions & Resources */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Admissions &amp; Disclosures
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link href="/procedure" className="hover:text-white transition-colors">Admission Procedure</Link></li>
              <li><Link href="/aadmission-form" className="hover:text-white transition-colors">Online Admission Form</Link></li>
              <li><Link href="/fee-structure" className="hover:text-white transition-colors">Fee Structure</Link></li>
              <li>
                <a
                  href={SCHOOL_CONTACT.payFeePortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Pay Fee Online (Studybase)</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li><Link href="/mandatory-public-disclosure" className="hover:text-white transition-colors">Mandatory Public Disclosure</Link></li>
              <li>
                <a
                  href={OFFICIAL_DOCUMENTS[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>School Circulars (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </li>
            </ul>
          </div>

          {/* Campus Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Bikaner Campus
            </h4>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A92332] brightness-150 shrink-0 mt-0.5" />
                <span>{SCHOOL_CONTACT.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#A92332] brightness-150 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div>Office: <a href={`tel:${SCHOOL_CONTACT.officePhone}`} className="hover:text-white">{SCHOOL_CONTACT.officePhone}</a></div>
                  <div>Admission: <a href={`tel:${SCHOOL_CONTACT.admissionPhone}`} className="hover:text-white">{SCHOOL_CONTACT.admissionPhone}</a></div>
                  <div>HR Dept: <a href={`tel:${SCHOOL_CONTACT.hrPhone}`} className="hover:text-white">{SCHOOL_CONTACT.hrPhone}</a></div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A92332] brightness-150 shrink-0" />
                <a href={`mailto:${SCHOOL_CONTACT.email}`} className="hover:text-white">
                  {SCHOOL_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} {SCHOOL_CONTACT.name}, Bikaner. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/school-calendar" className="hover:text-white transition-colors">School Calendar</Link>
            <Link href="/holiday-calendar" className="hover:text-white transition-colors">Holiday Calendar</Link>
            <Link href="/photo-gallery" className="hover:text-white transition-colors">Photo Gallery</Link>
            <Link href="/contact-us" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
