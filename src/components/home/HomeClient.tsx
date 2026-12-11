'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ResilientImage as Image } from '@/components/ui/ResilientImage';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Instagram,
  Microscope,
  Music,
  Play,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import {
  AnimatedCounter,
  ParallaxFrame,
  RevealSection,
} from '@/components/motion/MotionPrimitives';
import { OFFICIAL_DOCUMENTS, SCHOOL_CONTACT } from '@/lib/navigation';
import { SCHOOL_HISTORY_TIMELINE } from '@/data/school-history';
import { DemoBadge } from '@/components/ui/DemoBadge';

export interface LeadershipProfile {
  role: string;
  name: string;
  quote: string;
  message: string;
  image: string;
  href: string;
}

export interface HomeNewsItem {
  id: number;
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
}

export interface HomeProps {
  heroImage: string;
  aboutImage: string;
  leadership: LeadershipProfile[];
  facilities: Array<{ title: string; subtitle: string; image: string; href: string }>;
  initiatives: Array<{ title: string; tag: string; description: string; href: string }>;
  news: HomeNewsItem[];
  galleryImages: string[];
  boardResults: Array<{ label: string; image: string }>;
  totalPagesCount: number;
  totalPdfCount: number;
}

export function HomeClient({
  heroImage,
  aboutImage,
  leadership,
  facilities,
  initiatives,
  news,
  galleryImages,
  boardResults,
  totalPagesCount,
  totalPdfCount,
}: HomeProps) {
  const [activeLeader, setActiveLeader] = useState(0);
  const currentLeader = leadership[activeLeader] ?? leadership[0];

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. CINEMATIC EDITORIAL HERO */}
      <section className="relative bg-[#0E1C36] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="RSV Group of Schools Campus in Bikaner"
            fill
            priority
            fetchPriority="high"
            className="object-cover object-center opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1C36] via-[#0E1C36]/85 to-[#0E1C36]/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-3 border-l-2 border-[#A92332] pl-4"
              >
                <span className="text-xs uppercase tracking-[0.22em] text-white/85 font-semibold">
                  Established 1959 · Bikaner, Rajasthan
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-display text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.04] tracking-tight text-white"
              >
                Shaping Bright Futures
                <span className="block text-white/85 font-normal italic">
                  Through Discipline &amp; Discovery
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed"
              >
                Operating under Rashtra Sahayak Vidhyalaya Samiti (Regd. 1958)
                with CBSE Affiliation No. 1730214, RSV Group of Schools offers
                co-educational English-medium education from Nursery to Class XII.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  href="/aadmission-form"
                  className="inline-flex items-center gap-2.5 bg-[#A92332] hover:bg-[#881A27] text-white text-xs font-semibold uppercase tracking-[0.16em] px-7 py-4 transition-colors duration-300"
                >
                  <span>Admissions Open (Nursery – IX &amp; XI)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/school-campus"
                  className="inline-flex items-center gap-2.5 border border-white/35 hover:border-white hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-[0.16em] px-7 py-4 transition-colors duration-300"
                >
                  <span>Explore Campus</span>
                </Link>
              </motion.div>
            </div>

            {/* Right Asymmetric Quick Access Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 bg-white/95 text-[#141B29] p-6 sm:p-7 border-t-4 border-[#A92332] shadow-2xl"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A92332] mb-4">
                Quick Portals &amp; Notices
              </p>
              <div className="divide-y divide-[#E2E6EC]">
                <Link
                  href="/procedure"
                  className="py-3 flex items-center justify-between text-sm font-medium text-[#172C50] hover:text-[#A92332] transition-colors group"
                >
                  <span>Admission Procedure 2026–27</span>
                  <ArrowUpRight className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332]" />
                </Link>
                <a
                  href={SCHOOL_CONTACT.payFeePortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 flex items-center justify-between text-sm font-medium text-[#172C50] hover:text-[#A92332] transition-colors group"
                >
                  <span>Online Fee Payment (Studybase)</span>
                  <ExternalLink className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332]" />
                </a>
                <a
                  href={SCHOOL_CONTACT.prospectusPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 flex items-center justify-between text-sm font-medium text-[#172C50] hover:text-[#A92332] transition-colors group"
                >
                  <span>Download School Prospectus (PDF)</span>
                  <Download className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332]" />
                </a>
                <Link
                  href="/mandatory-public-disclosure"
                  className="py-3 flex items-center justify-between text-sm font-medium text-[#172C50] hover:text-[#A92332] transition-colors group"
                >
                  <span>CBSE Mandatory Disclosure (SARAS 7.0)</span>
                  <ArrowUpRight className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332]" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED MILESTONES STRIP (Real Counters from API & School Records) */}
      <section className="bg-white border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-l-2 border-[#A92332] pl-5">
              <div className="font-serif-display text-3xl sm:text-4xl font-bold text-[#172C50]">
                <AnimatedCounter value={1959} />
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#525E70] mt-1 font-medium">
                Established in 1959 · Bikaner
              </p>
            </div>
            <div className="border-l-2 border-[#172C50] pl-5">
              <div className="font-serif-display text-3xl sm:text-4xl font-bold text-[#172C50]">
                Nursery – XII
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#525E70] mt-1 font-medium">
                Co-Educational English Medium
              </p>
            </div>
            <div className="border-l-2 border-[#A92332] pl-5">
              <div className="font-serif-display text-3xl sm:text-4xl font-bold text-[#172C50]">
                1730214
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#525E70] mt-1 font-medium">
                CBSE Affiliation (Since 2005)
              </p>
            </div>
            <div className="border-l-2 border-[#172C50] pl-5">
              <div className="font-serif-display text-3xl sm:text-4xl font-bold text-[#172C50]">
                <AnimatedCounter value={totalPdfCount} />
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#525E70] mt-1 font-medium">
                Official Circulars &amp; Disclosures ({totalPagesCount} Pages)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SCHOOL INTRODUCTION & HISTORY TIMELINE (Asymmetric Split) */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <RevealSection className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
                Our Heritage · Est. 1959
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#172C50] leading-[1.1]">
                A Legacy Rooted in Values, Built for Tomorrow
              </h2>
              <p className="text-[#525E70] text-base sm:text-lg leading-relaxed">
                Founded in 1959 at Roshni Garh in Bikaner by the eminent
                socialist Late Shri Ram Narayan Swami under the auspices of
                Rashtra Sahayak Vidhyalaya Samiti, RSV Group of Schools has
                evolved over six decades into one of Bikaner&apos;s premier
                CBSE institutions.
              </p>

              {/* Verified Historical Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                {SCHOOL_HISTORY_TIMELINE.map((item) => (
                  <div
                    key={item.year}
                    className="bg-white p-5 border border-[#E2E6EC] border-t-2 border-t-[#172C50]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif-display text-2xl font-bold text-[#A92332]">
                        {item.year}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#172C50]">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-sm text-[#525E70] mt-1.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332] transition-colors"
                >
                  <span>Read Full History</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/our-vision"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#525E70] hover:text-[#172C50] transition-colors"
                >
                  <span>Vision &amp; Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </RevealSection>

            <RevealSection delay={0.12} className="lg:col-span-6">
              <div className="relative">
                <ParallaxFrame className="aspect-[4/3] bg-[#172C50]">
                  <Image
                    src={aboutImage}
                    alt="RSV Group of Schools JNV Colony Campus"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </ParallaxFrame>
                <div className="bg-[#172C50] text-white p-6 sm:p-8 max-w-sm lg:-mt-14 lg:ml-8 relative z-10 border-l-4 border-[#A92332]">
                  <p className="font-serif-display text-xl italic leading-snug">
                    &ldquo;Empowering students to think critically, act
                    compassionately, and solve real-world problems.&rdquo;
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/70 mt-3">
                    Rashtra Sahayak Vidhyalaya Samiti
                  </p>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP MESSAGES (Interactive Editorial Showcase) */}
      <section className="bg-white py-20 lg:py-28 border-y border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
                Institutional Leadership
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#172C50] mt-2">
                Guiding Voices of RSV
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {leadership.map((leader, idx) => (
                <button
                  key={leader.role}
                  type="button"
                  onClick={() => setActiveLeader(idx)}
                  className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors border ${
                    activeLeader === idx
                      ? 'bg-[#172C50] text-white border-[#172C50]'
                      : 'bg-[#FAF8F5] text-[#172C50] border-[#E2E6EC] hover:border-[#A92332]'
                  }`}
                >
                  {leader.role}
                </button>
              ))}
            </div>
          </RevealSection>

          {currentLeader && (
            <motion.div
              key={currentLeader.role}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#FAF8F5] border border-[#E2E6EC] p-6 sm:p-10 lg:p-12"
            >
              <div className="lg:col-span-4">
                <div className="relative aspect-[3/4] bg-[#172C50] overflow-hidden border-b-4 border-[#A92332]">
                  <Image
                    src={currentLeader.image}
                    alt={currentLeader.name}
                    fill
                    loading="eager"
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-block bg-[#A92332]/10 text-[#A92332] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em]">
                  {currentLeader.role}
                </div>
                {currentLeader.quote && (
                  <blockquote className="font-serif-display text-2xl sm:text-3xl text-[#172C50] italic leading-snug">
                    {currentLeader.quote}
                  </blockquote>
                )}
                <p className="text-[#525E70] text-base sm:text-lg leading-relaxed">
                  {currentLeader.message}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E6EC]">
                  <div>
                    <div className="font-serif-display text-2xl font-bold text-[#172C50]">
                      {currentLeader.name}
                    </div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#525E70]">
                      {currentLeader.role} · RSV Group of Schools
                    </div>
                  </div>
                  <Link
                    href={currentLeader.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#A92332] hover:text-[#172C50] transition-colors"
                  >
                    <span>Read Complete Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* 5. ACADEMIC EXCELLENCE & SPECIAL INITIATIVES */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
                Academics &amp; Future Readiness
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#172C50] mt-2 leading-[1.1]">
                Academic Rigour Meets Real-World Initiatives
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-end space-y-4">
              <p className="text-[#525E70] text-base sm:text-lg leading-relaxed">
                From SMART Board interactive classrooms and morning Vedic
                assemblies to specialized career pathways, RSV prepares
                students for board excellence, competitive examinations, and
                global citizenship.
              </p>
              <div className="flex flex-wrap gap-6 pt-1">
                <Link
                  href="/curriculum"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332]"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>CBSE Curriculum</span>
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332]"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Courses &amp; Streams</span>
                </Link>
                <Link
                  href="/career-counsling"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332]"
                >
                  <Compass className="w-4 h-4" />
                  <span>Career Counselling</span>
                </Link>
              </div>
            </div>
          </RevealSection>

          {/* Special Initiatives Editorial Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {initiatives.map((item, idx) => (
              <RevealSection key={item.title} delay={idx * 0.08}>
                <Link
                  href={item.href}
                  className="group block h-full bg-white border border-[#E2E6EC] p-8 hover:border-[#172C50] transition-colors relative"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A92332]">
                      {item.tag}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-[#525E70] group-hover:text-[#A92332] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <h3 className="font-serif-display text-2xl font-bold text-[#172C50] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#525E70] leading-relaxed">
                    {item.description}
                  </p>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CAMPUS & FACILITIES SHOWCASE */}
      <section className="bg-white py-20 lg:py-28 border-t border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
                Life at RSV · JNV Colony Campus
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#172C50] mt-2">
                Purpose-Built Learning Spaces
              </h2>
            </div>
            <Link
              href="/school-campus"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332]"
            >
              <span>Explore All Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((fac, idx) => (
              <RevealSection key={fac.title} delay={(idx % 4) * 0.06}>
                <Link href={fac.href} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#172C50]">
                    <Image
                      src={fac.image}
                      alt={fac.title}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1C36]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-white/80 block">
                        {fac.subtitle}
                      </span>
                      <h3 className="font-serif-display text-xl font-semibold">
                        {fac.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ACHIEVEMENTS, BOARD RESULTS & SPORTS (Dark Navy Architectural Section) */}
      <section className="bg-[#172C50] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealSection className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332] brightness-150">
                Excellence &amp; Honours
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold leading-[1.1]">
                CBSE Board Results &amp; Sporting Distinction
              </h2>
              <p className="text-white/80 text-base leading-relaxed">
                Our students consistently demonstrate academic mastery in CBSE
                Class X and Class XII board examinations while representing
                the school at District, State, and National sporting arenas.
              </p>

              <div className="space-y-3 pt-2">
                <Link
                  href="/academics-2"
                  className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Award className="w-5 h-5 text-[#A92332] brightness-150" />
                    Academic Accomplishments
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/sports-achievements"
                  className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Trophy className="w-5 h-5 text-[#A92332] brightness-150" />
                    Sports Achievements (National · State · District)
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/enrichment-programs"
                  className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Users className="w-5 h-5 text-[#A92332] brightness-150" />
                    Enrichment &amp; Cultural Programs
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </RevealSection>

            <RevealSection delay={0.12} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {boardResults.map((res) => (
                <a
                  key={res.label}
                  href={res.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-white/5 border border-white/15 p-3 hover:border-white/40 transition-colors"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0E1C36]">
                    <Image
                      src={res.image}
                      alt={res.label}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 35vw"
                    />
                  </div>
                  <div className="pt-3 pb-1 px-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-white">
                      {res.label}
                    </span>
                    <ExternalLink className="w-4 h-4 text-white/60 group-hover:text-white" />
                  </div>
                </a>
              ))}
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 8. LATEST NEWS & OFFICIAL CIRCULARS (Asymmetric Split) */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Latest News from WP Posts */}
            <div className="lg:col-span-7 space-y-8">
              <RevealSection className="flex items-end justify-between border-b border-[#E2E6EC] pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
                    Campus Chronicle
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#172C50] mt-1">
                    Latest News &amp; Events
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332] inline-flex items-center gap-1.5"
                >
                  <span>All Posts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </RevealSection>

              <div className="space-y-6">
                {news.map((post, idx) => (
                  <RevealSection key={post.id} delay={idx * 0.06}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group grid grid-cols-1 sm:grid-cols-12 gap-5 bg-white border border-[#E2E6EC] p-4 hover:border-[#172C50] transition-colors"
                    >
                      <div className="sm:col-span-4 relative aspect-[4/3] bg-[#172C50] overflow-hidden">
                        {post.image && (
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, 220px"
                          />
                        )}
                      </div>
                      <div className="sm:col-span-8 flex flex-col justify-center space-y-2">
                        <div className="flex items-center gap-2 text-xs text-[#525E70]">
                          <Calendar className="w-3.5 h-3.5 text-[#A92332]" />
                          <span>
                            {new Date(post.date).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#172C50] group-hover:text-[#A92332] transition-colors leading-snug">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="text-sm text-[#525E70] line-clamp-2">
                            {post.excerpt}
                          </p>
                        )}
                      </div>
                    </Link>
                  </RevealSection>
                ))}
              </div>
            </div>

            {/* Notices, Circulars & Official PDFs */}
            <div className="lg:col-span-5 space-y-6">
              <RevealSection className="border-b border-[#E2E6EC] pb-4 flex items-end justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
                    Official Repository
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#172C50] mt-1">
                    Notices &amp; Circulars
                  </h2>
                </div>
                <Link
                  href="/mandatory-public-disclosure"
                  className="text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332]"
                >
                  View All
                </Link>
              </RevealSection>

              <div className="bg-white border border-[#E2E6EC] divide-y divide-[#E2E6EC]">
                {OFFICIAL_DOCUMENTS.slice(0, 7).map((doc) => (
                  <a
                    key={doc.title}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 p-4 hover:bg-[#FAF8F5] transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-4 h-4 text-[#A92332] shrink-0 mt-1" />
                      <div>
                        <p className="text-sm font-semibold text-[#172C50] group-hover:text-[#A92332] transition-colors">
                          {doc.title}
                        </p>
                        <span className="text-[11px] uppercase tracking-[0.14em] text-[#525E70]">
                          {doc.category} · PDF
                        </span>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE RSV & CAMPUS FILM (Missing Website B Content Migrated) */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
                Why Choose RSV School Bikaner
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#172C50] leading-[1.1]">
                One of the Largest, Most Diverse Schools in Bikaner
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: 'Affordability',
                    desc: 'Quality CBSE education meets affordability — where dreams take flight without breaking the bank.',
                  },
                  {
                    title: 'Rigorous Academics',
                    desc: 'Fostering a culture of excellence where every lesson is a stepping stone in knowledge and personal growth.',
                  },
                  {
                    title: 'Inspiring Student Life',
                    desc: 'Where friendships, knowledge, and dreams unite to shape the leaders of tomorrow.',
                  },
                  {
                    title: 'Holistic Development',
                    desc: 'Focusing on the overall personality growth of every student, nurturing individual strengths.',
                  },
                  {
                    title: 'Innovative SMART Teaching',
                    desc: 'Interactive SMART Board classrooms supporting engaging, modern instruction and concept clarity.',
                  },
                ].map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className={`bg-white border border-[#E2E6EC] p-5 border-l-2 border-l-[#A92332] ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <h3 className="font-serif-display text-xl font-bold text-[#172C50]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525E70] mt-1.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="aspect-video bg-[#0E1C36] border border-[#E2E6EC] overflow-hidden shadow-lg">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/ZfWffGPXv9I?rel=0"
                  title="RSV Group of Schools Campus Film"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E2E6EC] px-5 py-3.5">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[#172C50]">
                  <Instagram className="w-4 h-4 text-[#A92332]" />
                  <span>Follow campus life &amp; reels on <strong>@rsvhrsec</strong></span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href="https://youtu.be/ZfWffGPXv9I"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold uppercase tracking-[0.14em] text-[#172C50] hover:text-[#A92332] inline-flex items-center gap-1"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SCHOOL_CONTACT.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold uppercase tracking-[0.14em] text-[#A92332] hover:text-[#172C50] inline-flex items-center gap-1"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 9B. PARENT & ALUMNI STORIES PLACEHOLDER (No Fabricated Testimonials) */}
      <section className="bg-white py-16 border-t border-[#E2E6EC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex justify-center">
            <DemoBadge variant="coming-soon" label="CONTENT PENDING APPROVAL" />
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#172C50]">
            Parent &amp; Alumni Stories Coming Soon
          </h2>
          <p className="text-sm sm:text-base text-[#525E70] max-w-2xl mx-auto leading-relaxed">
            RSV Group of Schools publishes only verified parent and alumni
            experiences. Approved testimonials from our Bikaner community will
            appear here once cleared by school administration.
          </p>
          <div className="pt-2">
            <Link
              href="/rsv-alumni"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#A92332] hover:text-[#172C50]"
            >
              <span>Visit RSV Alumni Network</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. LIFE AT RSV — COMMUNITY SHOWCASE */}
      <section className="bg-white py-20 border-t border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A92332]">
                Campus &amp; Community
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#172C50] mt-1">
                Life at RSV
              </h2>
              <p className="text-sm sm:text-base text-[#525E70] mt-2 leading-relaxed">
                Discover the activities, achievements, celebrations, and
                everyday moments that make our school community special.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SCHOOL_CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#E2E6EC] hover:border-[#A92332] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#172C50] hover:text-[#A92332] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#A92332]" />
                <span>@rsvhrsec</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/photo-gallery"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#172C50] hover:text-[#A92332]"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.slice(0, 8).map((src, i) => (
              <RevealSection key={src} delay={(i % 4) * 0.05}>
                <Link
                  href="/photo-gallery"
                  className="group relative block aspect-square overflow-hidden bg-[#172C50]"
                >
                  <Image
                    src={src}
                    alt={`RSV School campus activity ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ADMISSION CALL TO ACTION */}
      <section className="bg-[#A92332] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">
              Admissions 2026–27 · Nursery to IX &amp; XI
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold leading-tight">
              Begin Your Child&apos;s Journey at RSV Group of Schools
            </h2>
            <p className="text-white/85 text-base">
              Visit our JNV Colony campus in Bikaner or submit an online
              admission enquiry. Helpline: {SCHOOL_CONTACT.admissionPhone}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('rsv:open-enquiry'))}
              className="bg-white text-[#172C50] hover:bg-[#FAF8F5] text-xs font-bold uppercase tracking-[0.16em] px-7 py-4 transition-colors inline-flex items-center gap-2"
            >
              <span>Quick Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/aadmission-form"
              className="border border-white/50 hover:border-white hover:bg-white/10 text-white text-xs font-bold uppercase tracking-[0.16em] px-7 py-4 transition-colors"
            >
              Full Admission Form
            </Link>
            <Link
              href="/contact-us"
              className="border border-white/30 hover:border-white hover:bg-white/10 text-white text-xs font-bold uppercase tracking-[0.16em] px-6 py-4 transition-colors"
            >
              Schedule Visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
