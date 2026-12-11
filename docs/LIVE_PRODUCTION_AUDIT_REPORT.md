# Live Production Audit Report — RSV Group of Schools

**Audit Date:** 2026-12-12  
**Live Website A:** `https://rsv.journeysafari.com/`  
**Official Reference Website B:** `https://rsvschools.com/`  
**Local Project:** `d:\MS_WORLD_01\rsv\` (`main` at `c4f66cb` + uncommitted local fixes)

---

## 1. Deployment & Sync Status
- **Git Branch:** `main` (`c4f66cb`) with uncommitted local upgrades in `src/` and `docs/`.
- **Live Render Deployment (`https://rsv.journeysafari.com/`):** Currently serving commit `c4f66cb` (verified via live HTML showing `youtube.com/embed/ZfWffGPXv9I` and `404` on newly added local-only routes `/notices`, `/portal`, `/admissions/tracker`). Local fixes are **not yet pushed or deployed** per release instructions.

---

## 2. Production Audit Matrix

| Audit Area | Status | Evidence |
|---|---|---|
| **Render Deployment** | **PARTIAL** | Live `https://rsv.journeysafari.com/` is online (`HTTP 200` on `/`), serving `c4f66cb`; newer local fixes (`notices`, `portal`, `admissions/tracker`, `youtube-nocookie`, modal ARIA, `media-resolver.ts`) await push/deploy. |
| **Homepage** | **PASS** | Live `/` returns `HTTP 200` with `Why Choose RSV`, Campus Film, and Instagram showcase. |
| **All Routes** | **PARTIAL** | `42 / 46` live routes tested returned `HTTP 200` (all WordPress `PRIMARY_NAV` slugs passed); `/notices`, `/portal`, `/admissions/tracker` returned `404` on live because they exist only in the uncommitted local build; `/nonexistent-404-audit` returned `404`. |
| **Images** | **PARTIAL** | `public/wp-content/uploads/` has `0` local files; live images still depend on `rsvschools.com` (Hostinger resets automated downloads). Local `getLocalMediaUrl()` + `ResilientImage` fallback are ready once ZIP is extracted. |
| **Logo & Favicon** | **PASS** | Official RSV logo and favicon URLs configured in `SCHOOL_CONTACT` (`navigation.ts`) and `layout.tsx`. |
| **SEO Metadata** | **PASS** | `metadataBase` (`https://rsv.journeysafari.com`), `/robots.txt` (`200`), and `/sitemap.xml` (`200`, excluding `noindex` `/search` locally) verified. |
| **Canonical URLs** | **PASS** | Self-referencing canonicals verified across tested live & local routes; inherited `'./'` bug fixed locally across all static routes. |
| **School JSON-LD** | **PARTIAL** | `@type: "School"` JSON-LD with `logo`, `foundingDate: "1959"`, CBSE `1730214`, Bikaner address, phone, and email verified on local `next start`; external Google Rich Results Test not run from CLI. |
| **Campus Video** | **PASS** | Official `ZfWffGPXv9I` verified live (`youtube.com/embed/...`) and upgraded locally to `youtube-nocookie.com/embed/ZfWffGPXv9I?rel=0` + direct YouTube fallback. |
| **Instagram** | **PASS** | Official `https://www.instagram.com/rsvhrsec/` profile highlight verified without fake posts or engagement counts. |
| **Enquiry Form** | **PARTIAL** | `QuickEnquiryModal.tsx` verified with dialog ARIA, focus restoration, and 10-digit phone/email validation; live POST to `/api/forms/submit` not triggered to avoid sending test spam to the school. |
| **Search** | **PASS** | Header search link (desktop + mobile drawer) and `/search?q=admission` (`200`) + `/search?q=xyznonexistent987` (`200`) verified on local `next start`; live `/search` returned `200`. |
| **Admission Form** | **PARTIAL** | `/aadmission-form` returns `200` live & locally; live Forminator submission not triggered to avoid test spam. |
| **Fee Payment Redirect** | **PASS** | `/pay-fee` returns `200`; `https://app.studybase.in/login` verified `HTTP 200`. |
| **Careers** | **PARTIAL** | `/careers` returns `200` live & locally; live Forminator submission not triggered. |
| **PDF Hub** | **PASS** | `/mandatory-public-disclosure` returns `200` live & locally with `OFFICIAL_DOCUMENTS` (`AFFIDAVIT-.pdf`, SARAS 7.0, circulars). |
| **Gallery** | **PASS** | `/photo-gallery` returns `200` live & locally. |
| **Blog** | **PASS** | `/blog` returns `200` live & locally. |
| **Alumni Portal** | **EXTERNAL DEPENDENCY** | `https://alumni.rsvschools.com/` failed SSL/TLS connection (`status 0`); `/api/alumni-status` honestly returns `available: false` and `/rsv-alumni` (`200`) displays unavailable state. |
| **Mobile Responsive** | **NOT TESTED** | Responsive Tailwind breakpoints verified in source; live browser viewport screenshots (`360px`–`1920px`) not executed in this CLI session. |
| **Accessibility** | **PARTIAL** | Semantic landmarks, dialog ARIA, focus restoration, `aria-live`, and `aria-label`s verified in source; automated axe/screen-reader run not executed. |
| **TypeScript** | **PASS** | `npx tsc --noEmit` exited with `0` errors. |
| **Production Build** | **PASS** | `npm run build` (`Next.js 15.5.29`) compiled cleanly with `62 / 62` static/SSG pages and `0` errors. |
