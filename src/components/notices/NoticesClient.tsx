'use client';

import React, { useState } from 'react';
import { Calendar, Search } from 'lucide-react';
import {
  DEMO_EXAM_SCHEDULE,
  DEMO_NOTICES,
} from '@/data/mock/notices-demo';
import { DemoBadge } from '@/components/ui/DemoBadge';

export function NoticesClient() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = DEMO_NOTICES.filter((n) => {
    const matchCat = cat === 'All' || n.category === cat;
    const matchQ =
      !query.trim() ||
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.summary.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="space-y-10">
      <div className="bg-white border border-[#E2E6EC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
          <div className="space-y-1">
            <DemoBadge variant="sample" label="DEMO DATA · SAMPLE NOTICE FEED" />
            <h2 className="font-serif-display text-3xl font-semibold text-[#172C50]">
              Dynamic Notices Preview
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Admission', 'Examination', 'Holiday', 'Event'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider border ${
                  cat === c
                    ? 'bg-[#172C50] text-white border-[#172C50]'
                    : 'bg-[#FAF8F5] text-[#172C50] border-[#E2E6EC]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#525E70] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter sample notices..."
            className="w-full border border-[#E2E6EC] pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
          />
        </div>

        <div className="divide-y divide-[#E2E6EC]">
          {filtered.map((n) => (
            <div key={n.id} className="py-4 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <DemoBadge variant="demo" label="SAMPLE NOTICE" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#172C50]">
                  {n.category} · {n.session}
                </span>
              </div>
              <h3 className="font-serif-display text-2xl font-semibold text-[#172C50]">
                {n.title}
              </h3>
              <p className="text-sm text-[#525E70]">{n.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sample Exam Schedule */}
      <div className="bg-white border border-[#E2E6EC] p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <DemoBadge variant="coming-soon" label="SAMPLE SCHEDULE · COMING SOON" />
          <h2 className="font-serif-display text-3xl font-semibold text-[#172C50] flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#A92332]" />
            <span>Examination Schedule Preview</span>
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#172C50] text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Classes</th>
                <th className="px-4 py-3">Examination</th>
                <th className="px-4 py-3">Schedule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EC] text-sm">
              {DEMO_EXAM_SCHEDULE.map((row) => (
                <tr key={row.classRange}>
                  <td className="px-4 py-3 font-semibold text-[#172C50]">{row.classRange}</td>
                  <td className="px-4 py-3 text-[#525E70]">{row.examName}</td>
                  <td className="px-4 py-3 text-[#525E70]">{row.window}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
