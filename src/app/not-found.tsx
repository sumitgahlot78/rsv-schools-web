import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, FileCheck2, GraduationCap, Phone } from 'lucide-react';
import { ResilientImage } from '@/components/ui/ResilientImage';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export default function NotFound() {
  return (
    <div className="min-h-[68vh] bg-[#FAF8F5] flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full bg-white border border-[#E2E6EC] border-t-4 border-t-[#A92332] p-8 sm:p-12 text-center space-y-6">
        <div className="flex justify-center">
          <ResilientImage
            src={SCHOOL_CONTACT.faviconUrl}
            alt="RSV Group of Schools Emblem"
            width={56}
            height={56}
            className="w-14 h-14 object-contain"
          />
        </div>

        <div className="font-serif-display text-6xl sm:text-7xl font-bold text-[#172C50] leading-none">
          404
        </div>

        <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#172C50]">
          Oops! Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#525E70] leading-relaxed">
          The page you are looking for may have been moved, removed, or is
          temporarily unavailable.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go to Homepage</span>
          </Link>
          <Link
            href="/aadmission-form"
            className="inline-flex items-center gap-2 bg-[#A92332] hover:bg-[#881A27] text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Admission Enquiry</span>
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 border border-[#E2E6EC] hover:border-[#172C50] text-[#172C50] text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Contact Us</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-[#E2E6EC] flex flex-wrap justify-center gap-6 text-xs font-semibold text-[#172C50]">
          <Link href="/search" className="inline-flex items-center gap-1.5 hover:text-[#A92332]">
            <Search className="w-4 h-4 text-[#A92332]" />
            <span>Search Website</span>
          </Link>
          <Link href="/mandatory-public-disclosure" className="inline-flex items-center gap-1.5 hover:text-[#A92332]">
            <FileCheck2 className="w-4 h-4 text-[#A92332]" />
            <span>Mandatory Disclosure</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
