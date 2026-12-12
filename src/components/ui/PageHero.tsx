'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronRight, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { ResilientImage } from '@/components/ui/ResilientImage';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  imageUrl?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  imageUrl,
}: PageHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[#172C50] text-white border-b-4 border-[#A92332] relative overflow-hidden">
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(circle_at_top_right,#A92332,transparent_55%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-4"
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
              <p className="text-base sm:text-lg text-white/80 leading-relaxed pt-1 max-w-2xl">
                {description}
              </p>
            )}
          </motion.div>

          {/* Right Institutional Panel (Contextual Photo or RSV Crest Snapshot) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            {imageUrl ? (
              <div className="relative aspect-[16/10] bg-[#0E1C36] border border-white/15 shadow-2xl overflow-hidden">
                <ResilientImage
                  src={imageUrl}
                  alt={title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1C36]/95 via-[#0E1C36]/60 to-transparent px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 truncate">
                    {title}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/75 shrink-0">
                    CBSE {SCHOOL_CONTACT.cbseAffiliation}
                  </span>
                </div>
              </div>
            ) : (
              <div className="bg-white/[0.06] backdrop-blur-sm border border-white/15 border-l-4 border-l-[#A92332] p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 bg-white p-1.5 rounded-sm flex items-center justify-center shrink-0">
                    <ResilientImage
                      src={SCHOOL_CONTACT.faviconUrl}
                      alt="RSV Group of Schools Emblem"
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-serif-display text-xl font-bold text-white leading-tight">
                      {SCHOOL_CONTACT.name}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.14em] text-white/70 mt-0.5">
                      Est. 1959 · Bikaner, Rajasthan
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-white/85">
                    <ShieldCheck className="w-4 h-4 text-[#A92332] brightness-150 shrink-0" />
                    <span>CBSE No. {SCHOOL_CONTACT.cbseAffiliation}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/85">
                    <MapPin className="w-4 h-4 text-[#A92332] brightness-150 shrink-0" />
                    <span>JNV Colony, Bikaner</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <a
                    href={`tel:${SCHOOL_CONTACT.admissionPhone}`}
                    className="inline-flex items-center gap-1.5 text-xs text-white/85 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#A92332] brightness-150" />
                    <span>{SCHOOL_CONTACT.admissionPhone}</span>
                  </a>
                  <Link
                    href="/aadmission-form"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] bg-[#A92332] hover:bg-[#881A27] text-white px-3.5 py-2 transition-colors"
                  >
                    <span>Admissions 2026–27</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
