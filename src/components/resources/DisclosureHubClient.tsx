'use client';

import React, { useMemo, useState } from 'react';
import { Download, Eye, FileText, Search, X } from 'lucide-react';

export interface DisclosureDoc {
  title: string;
  category: string;
  url: string;
  sizeLabel?: string;
}

export function DisclosureHubClient({ documents }: { documents: DisclosureDoc[] }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [previewDoc, setPreviewDoc] = useState<DisclosureDoc | null>(null);

  const categories = useMemo(() => {
    const cats = new Set(documents.map((d) => d.category));
    return ['All', ...cats];
  }, [documents]);

  const filtered = useMemo(() => {
    return documents.filter((doc) => {
      const matchCat = activeCategory === 'All' || doc.category === activeCategory;
      const matchQuery =
        !query.trim() ||
        doc.title.toLowerCase().includes(query.toLowerCase()) ||
        doc.category.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [documents, activeCategory, query]);

  return (
    <div className="space-y-8">
      {/* Search & Category Filter */}
      <div className="bg-white border border-[#E2E6EC] p-5 sm:p-6 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#525E70] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search disclosures, certificates, circulars..."
            className="w-full border border-[#E2E6EC] pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors ${
                activeCategory === cat
                  ? 'bg-[#172C50] text-white border-[#172C50]'
                  : 'bg-[#FAF8F5] text-[#172C50] border-[#E2E6EC] hover:border-[#A92332]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Document Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E2E6EC] p-10 text-center text-[#525E70]">
          No documents match your filter. Try clearing the search box.
        </div>
      ) : (
        <div className="bg-white border border-[#E2E6EC] divide-y divide-[#E2E6EC]">
          {filtered.map((doc) => (
            <div
              key={doc.url + doc.title}
              className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#172C50]/5 border border-[#E2E6EC] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-[#A92332]" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A92332]">
                    {doc.category} {doc.sizeLabel ? `· ${doc.sizeLabel}` : ''}
                  </span>
                  <h3 className="text-base font-semibold text-[#172C50] mt-0.5">
                    {doc.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="inline-flex items-center gap-1.5 border border-[#E2E6EC] hover:border-[#172C50] text-[#172C50] text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Inline PDF Preview Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 bg-[#0E1C36]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="bg-white w-full max-w-5xl h-[85vh] flex flex-col border-t-4 border-[#A92332]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#E2E6EC] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A92332]">
                  {previewDoc.category}
                </span>
                <h4 className="font-semibold text-[#172C50] truncate">
                  {previewDoc.title}
                </h4>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={previewDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-wider bg-[#172C50] text-white px-3.5 py-2"
                >
                  Open in New Tab
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close PDF preview"
                  className="p-2 text-[#525E70] hover:text-[#A92332]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <iframe
              src={previewDoc.url}
              title={previewDoc.title}
              className="flex-1 w-full border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
}
