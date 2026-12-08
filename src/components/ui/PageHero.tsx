'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[#172C50] text-white border-b-4 border-[#A92332] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,#A92332,transparent_55%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/70">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-white/40" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4"
        >
          <div className="inline-flex items-center gap-3 border-l-2 border-[#A92332] pl-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-white/85">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
            {title}
          </h1>
          {description && (
            <p className="text-base sm:text-lg text-white/80 leading-relaxed pt-1">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
