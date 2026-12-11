'use client';

import React from 'react';
import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] bg-[#FAF8F5] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border border-[#E2E6EC] border-t-4 border-t-[#A92332] p-8 text-center space-y-5">
        <h2 className="font-serif-display text-3xl font-semibold text-[#172C50]">
          Temporarily Unavailable
        </h2>
        <p className="text-sm text-[#525E70] leading-relaxed">
          We encountered a temporary issue loading this page from the school
          content server. Please try again.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.15em] px-5 py-3 transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="border border-[#E2E6EC] text-[#172C50] text-xs font-bold uppercase tracking-[0.15em] px-5 py-3"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
