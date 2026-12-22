'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF8F5] text-[#141B29] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-[#E2E6EC] border-t-4 border-t-[#A92332] p-8 text-center space-y-5">
          <h2 className="text-2xl font-bold text-[#172C50]">
            RSV Group of Schools
          </h2>
          <p className="text-sm text-[#525E70] leading-relaxed">
            A temporary connection issue occurred. Please refresh or try again.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.15em] px-5 py-3 transition-colors"
            >
              Reload Page
            </button>
            <a
              href="/"
              className="border border-[#E2E6EC] text-[#172C50] text-xs font-bold uppercase tracking-[0.15em] px-5 py-3"
            >
              Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
