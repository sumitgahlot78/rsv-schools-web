'use client';

import React, { useState } from 'react';
import { ResilientImage as Image } from '@/components/ui/ResilientImage';
import { Download, FileText, X, ZoomIn } from 'lucide-react';
import type { ParsedContent } from '@/lib/content-parser';
import { RevealSection } from '@/components/motion/MotionPrimitives';

interface RichContentRendererProps {
  parsed: ParsedContent;
  showImages?: boolean;
  emptyFallbackText?: string;
}

export function RichContentRenderer({
  parsed,
  showImages = true,
  emptyFallbackText,
}: RichContentRendererProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const hasContent =
    parsed.paragraphs.length > 0 ||
    parsed.lists.length > 0 ||
    parsed.tables.length > 0 ||
    parsed.pdfs.length > 0 ||
    (showImages && parsed.images.length > 0) ||
    parsed.youtubeLinks.length > 0 ||
    parsed.iframes.length > 0;

  if (!hasContent) {
    return (
      <div className="bg-white border border-[#E2E6EC] p-8 text-center text-[#525E70]">
        {emptyFallbackText || 'Content is currently being updated on the school portal.'}
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Paragraphs & Lists */}
      {(parsed.paragraphs.length > 0 || parsed.lists.length > 0) && (
        <RevealSection className="bg-white border border-[#E2E6EC] p-6 sm:p-10 space-y-5">
          {parsed.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-[#141B29]/90 text-base sm:text-[17px] leading-[1.8]"
            >
              {p}
            </p>
          ))}
          {parsed.lists.map((list, lIdx) => (
            <ul
              key={lIdx}
              className="space-y-2.5 pl-5 list-disc marker:text-[#A92332] text-[#141B29]/90 text-base leading-relaxed pt-2"
            >
              {list.map((item, iIdx) => (
                <li key={iIdx}>{item}</li>
              ))}
            </ul>
          ))}
        </RevealSection>
      )}

      {/* Structured Tables */}
      {parsed.tables.map((table, tIdx) => (
        <RevealSection
          key={tIdx}
          className="bg-white border border-[#E2E6EC] overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              {table.headers.length > 0 && (
                <thead className="bg-[#172C50] text-white text-xs uppercase tracking-[0.14em]">
                  <tr>
                    {table.headers.map((h, hIdx) => (
                      <th key={hIdx} className="px-5 py-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody className="divide-y divide-[#E2E6EC] text-sm text-[#141B29]">
                {table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#FAF8F5] transition-colors">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-5 py-3.5 align-top">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealSection>
      ))}

      {/* PDF Documents */}
      {parsed.pdfs.length > 0 && (
        <RevealSection className="space-y-4">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#172C50]">
            Downloadable Documents &amp; Circulars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {parsed.pdfs.map((pdf) => (
              <a
                key={pdf.url}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 bg-white border border-[#E2E6EC] p-5 hover:border-[#A92332] transition-colors group"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <FileText className="w-5 h-5 text-[#A92332] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#172C50] group-hover:text-[#A92332] transition-colors truncate">
                      {pdf.title}
                    </p>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#525E70]">
                      PDF Document · Open / Download
                    </span>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332] shrink-0" />
              </a>
            ))}
          </div>
        </RevealSection>
      )}

      {/* YouTube Videos */}
      {parsed.youtubeLinks.length > 0 && (
        <RevealSection className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {parsed.youtubeLinks.map((src) => (
            <div
              key={src}
              className="aspect-video bg-[#0E1C36] border border-[#E2E6EC] overflow-hidden"
            >
              <iframe
                src={src}
                title="RSV School Video"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ))}
        </RevealSection>
      )}

      {/* Embedded Iframes (Maps, etc.) */}
      {parsed.iframes.length > 0 && (
        <RevealSection className="space-y-6">
          {parsed.iframes.map((src) => (
            <div
              key={src}
              className="w-full h-[380px] bg-[#F1F3F6] border border-[#E2E6EC] overflow-hidden"
            >
              <iframe
                src={src}
                title="Embedded Campus Resource"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ))}
        </RevealSection>
      )}

      {/* Image Gallery */}
      {showImages && parsed.images.length > 0 && (
        <RevealSection className="space-y-5">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#172C50]">
            Visual Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {parsed.images.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setLightboxSrc(src)}
                className="group relative aspect-[4/3] bg-[#172C50] overflow-hidden border border-[#E2E6EC] text-left"
              >
                <Image
                  src={src}
                  alt={`RSV School visual ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute bottom-3 right-3 bg-[#0E1C36]/80 text-white p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </RevealSection>
      )}

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-[#0E1C36]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close image preview"
            className="absolute top-5 right-5 text-white bg-[#A92332] p-2.5 hover:bg-[#881A27]"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-5xl w-full max-h-[85vh] aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxSrc}
              alt="Enlarged campus view"
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </div>
  );
}
