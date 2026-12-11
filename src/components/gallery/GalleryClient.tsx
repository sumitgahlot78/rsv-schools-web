'use client';

import React, { useState } from 'react';
import { ResilientImage as Image } from '@/components/ui/ResilientImage';
import { X, ZoomIn } from 'lucide-react';

export interface GalleryItem {
  id: number;
  url: string;
  title: string;
}

const PAGE_SIZE = 24;

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [page, setPage] = useState(1);

  if (items.length === 0) {
    return (
      <div className="bg-white border border-[#E2E6EC] p-12 text-center text-[#525E70]">
        No gallery images available on this page.
      </div>
    );
  }

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = items.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group relative aspect-[4/3] bg-[#172C50] overflow-hidden border border-[#E2E6EC] text-left"
          >
            <Image
              src={item.url}
              alt={item.title || 'RSV Group of Schools Campus'}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1C36]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
              <span className="text-xs text-white font-medium truncate pr-3">
                {item.title}
              </span>
              <ZoomIn className="w-4 h-4 text-white shrink-0" />
            </div>
          </button>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-white border border-[#E2E6EC] text-[#172C50] hover:border-[#A92332] disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-xs font-semibold text-[#525E70]">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#172C50] text-white hover:bg-[#A92332] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#0E1C36]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 bg-[#A92332] text-white p-2.5 hover:bg-[#881A27]"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-5xl w-full h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.url}
              alt={selected.title}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </>
  );
}
