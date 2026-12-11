import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, FileCheck2, GraduationCap } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[65vh] bg-[#FAF8F5] flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full bg-white border border-[#E2E6EC] border-t-4 border-t-[#A92332] p-8 sm:p-12 text-center space-y-6">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
          404 · Page Not Found
        </span>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#172C50]">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-sm sm:text-base text-[#525E70] leading-relaxed">
          The page you requested may have moved or been updated. Use the quick
          links below or search the RSV Group of Schools portal.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 border border-[#E2E6EC] hover:border-[#172C50] text-[#172C50] text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Search Site</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-[#E2E6EC] flex flex-wrap justify-center gap-6 text-xs font-semibold text-[#172C50]">
          <Link href="/aadmission-form" className="inline-flex items-center gap-1.5 hover:text-[#A92332]">
            <GraduationCap className="w-4 h-4 text-[#A92332]" />
            <span>Admissions 2026–27</span>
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
