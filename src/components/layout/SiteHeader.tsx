'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ResilientImage } from '@/components/ui/ResilientImage';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  FileCheck2,
  ExternalLink,
  ArrowUpRight,
  Search,
} from 'lucide-react';
import { PRIMARY_NAV, SCHOOL_CONTACT, type NavItem } from '@/lib/navigation';
import { QuickEnquiryModal } from '@/components/forms/QuickEnquiryModal';

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onOpenEnquiry = () => setEnquiryOpen(true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('rsv:open-enquiry', onOpenEnquiry);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('rsv:open-enquiry', onOpenEnquiry);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Institutional Utility Bar */}
      <div className="bg-[#172C50] text-white/90 text-xs border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 overflow-hidden">
            <a
              href={`tel:${SCHOOL_CONTACT.admissionPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#A92332] brightness-150" />
              <span className="hidden sm:inline">Admissions:</span>
              <span className="font-medium">{SCHOOL_CONTACT.admissionPhone}</span>
            </a>
            <a
              href={`mailto:${SCHOOL_CONTACT.email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-white/70" />
              <span>{SCHOOL_CONTACT.email}</span>
            </a>
            <span className="hidden lg:inline text-white/50">|</span>
            <span className="hidden lg:inline text-white/75 tracking-wide">
              CBSE Affiliation No. {SCHOOL_CONTACT.cbseAffiliation} · Est. 1959
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/mandatory-public-disclosure"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mandatory Public Disclosure</span>
              <span className="sm:hidden">Disclosure</span>
            </Link>
            <a
              href={SCHOOL_CONTACT.payFeePortal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 bg-[#A92332] hover:bg-[#881A27] text-white px-2.5 py-1 font-medium tracking-wide transition-colors"
            >
              <span>Pay Fee</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Editorial Navigation */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#E2E6EC] shadow-sm'
            : 'bg-white border-[#E2E6EC]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-5 2xl:px-8 h-20 flex items-center justify-between gap-2.5 2xl:gap-4">
          {/* Brand Lockup */}
          <Link href="/" className="flex items-center gap-2 2xl:gap-3.5 group shrink-0">
            <ResilientImage
              src={SCHOOL_CONTACT.logoUrl}
              alt="RSV Group of Schools Official Logo"
              width={56}
              height={56}
              priority
              className="w-11 h-11 2xl:w-14 2xl:h-14 object-contain shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="flex flex-col">
              <span className="font-serif-display text-base xl:text-[17px] 2xl:text-2xl font-bold text-[#172C50] leading-tight tracking-tight whitespace-nowrap">
                RSV Group of Schools
              </span>
              <span className="text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.08em] 2xl:tracking-[0.18em] text-[#525E70] font-medium whitespace-nowrap">
                Bikaner · CBSE Co-Educational
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0 2xl:gap-1 shrink-0" aria-label="Primary Navigation">
            {PRIMARY_NAV.map((item) => (
              <DesktopNavItem
                key={item.label}
                item={item}
                isOpen={openMenu === item.label}
                onOpen={() => setOpenMenu(item.label)}
                onClose={() => setOpenMenu(null)}
                isActive={pathname === item.href}
              />
            ))}
          </nav>

          {/* Desktop CTA + Search + Mobile Toggle */}
          <div className="flex items-center gap-1.5 2xl:gap-2 shrink-0">
            <Link
              href="/search"
              aria-label="Search RSV School"
              title="Search RSV School"
              className="inline-flex items-center justify-center gap-1.5 h-8 2xl:h-9 px-2 2xl:px-2.5 rounded-sm border border-[#E2E6EC] text-xs font-semibold text-[#172C50] hover:border-[#172C50] hover:text-[#A92332] transition-colors whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 2xl:w-4 2xl:h-4" />
              <span className="hidden 2xl:inline">Search</span>
            </Link>

            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className="hidden md:inline-flex items-center justify-center h-8 2xl:h-9 rounded-sm border border-[#172C50] text-[#172C50] hover:bg-[#172C50] hover:text-white text-[10.5px] 2xl:text-[11px] font-semibold uppercase tracking-[0.08em] 2xl:tracking-[0.1em] px-2.5 2xl:px-3 transition-colors whitespace-nowrap"
            >
              Enquire
            </button>

            <Link
              href="/aadmission-form"
              className="hidden sm:inline-flex items-center justify-center gap-1 h-8 2xl:h-9 rounded-sm bg-[#172C50] hover:bg-[#A92332] text-white text-[10.5px] 2xl:text-[11px] font-semibold uppercase tracking-[0.08em] 2xl:tracking-[0.1em] px-2.5 2xl:px-3.5 transition-colors duration-300 whitespace-nowrap"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 text-[#172C50] hover:text-[#A92332] transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden bg-white border-b border-[#E2E6EC] overflow-hidden shadow-lg"
          >
            <div className="max-h-[75vh] overflow-y-auto px-4 py-4 space-y-1">
              {PRIMARY_NAV.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="border-b border-[#F1F3F6] last:border-0">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className="py-3 text-sm font-semibold tracking-wider text-[#172C50] hover:text-[#A92332] flex-1"
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(expanded ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          className="p-2 text-[#525E70]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              expanded ? 'rotate-180 text-[#A92332]' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && expanded && (
                      <div className="pl-4 pb-3 space-y-1.5">
                        {item.children!.map((child) =>
                          child.external ? (
                            <a
                              key={child.label}
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between py-1.5 text-sm text-[#525E70] hover:text-[#A92332]"
                            >
                              <span>{child.label}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block py-1.5 text-sm text-[#525E70] hover:text-[#A92332]"
                            >
                              {child.label}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 flex flex-col gap-2">
                <Link
                  href="/search"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#E2E6EC] text-[#172C50] text-xs font-semibold uppercase tracking-[0.14em] py-3 hover:border-[#172C50]"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Search Website</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setEnquiryOpen(true);
                  }}
                  className="w-full text-center border border-[#172C50] text-[#172C50] text-xs font-semibold uppercase tracking-[0.14em] py-3"
                >
                  Quick Admission Enquiry
                </button>
                <Link
                  href="/aadmission-form"
                  className="w-full text-center bg-[#A92332] text-white text-xs font-semibold uppercase tracking-[0.14em] py-3"
                >
                  Apply for Admission 2026–27
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <QuickEnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </header>
  );
}

function DesktopNavItem({
  item,
  isOpen,
  onOpen,
  onClose,
  isActive,
}: {
  item: NavItem;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  isActive: boolean;
}) {
  const hasChildren = Boolean(item.children?.length);

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <Link
        href={item.href}
        className={`relative px-1.5 2xl:px-2.5 py-2 text-[10.5px] 2xl:text-[12px] font-semibold tracking-[0.03em] 2xl:tracking-[0.09em] inline-flex items-center gap-0.5 2xl:gap-1 whitespace-nowrap transition-colors ${
          isActive || isOpen
            ? 'text-[#A92332]'
            : 'text-[#172C50] hover:text-[#A92332]'
        }`}
      >
        <span>{item.label}</span>
        {hasChildren && (
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        )}
        {/* Animated Underline */}
        <span
          className={`absolute left-3 right-3 bottom-0.5 h-[2px] bg-[#A92332] origin-left transition-transform duration-300 ${
            isActive || isOpen ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </Link>

      <AnimatePresence>
        {hasChildren && isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-full pt-2 w-64 z-50"
          >
            <div className="bg-white border border-[#E2E6EC] border-t-2 border-t-[#A92332] shadow-xl py-2">
              {item.children!.map((child) =>
                child.external ? (
                  <a
                    key={child.label}
                    href={child.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-2 text-[13px] text-[#141B29] hover:bg-[#FAF8F5] hover:text-[#A92332] transition-colors"
                  >
                    <span>{child.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ) : (
                  <Link
                    key={child.label}
                    href={child.href}
                    className="block px-4 py-2 text-[13px] text-[#141B29] hover:bg-[#FAF8F5] hover:text-[#A92332] transition-colors"
                  >
                    {child.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
