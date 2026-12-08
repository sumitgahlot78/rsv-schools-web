# RSV Group of Schools — Homepage Verification Report

**Verification Date:** 2026-12-07  
**Scope:** Homepage (`src/app/page.tsx`, `src/components/home/HomeClient.tsx`), Layout (`SiteHeader.tsx`, `SiteFooter.tsx`), API Layer (`src/lib/wp-api.ts`), Navigation (`src/lib/navigation.ts`), and `npm run build` verification.

---

## 1. Content Verification Against Original Website & WordPress API

- **Pages & PDFs Discovered**: Confirmed **51 published pages** (`X-WP-Total: 51`), **5 published posts**, **619 media items**, and **43 PDF documents** (`X-WP-Total: 43`) in `/wp-json/wp/v2/`.
- **Homepage (`home`, ID `2403`) Comparison**:
  - **Hero & Marquee**: Admissions open for `Nursery to IX & XI (All Streams)` — verified and reflected in Hero CTA and Admission CTA.
  - **School Introduction**: `Established in 1959`, `Rashtra Sahayak Vidhyalaya Samiti` (Societies Registration Act, 1958), co-educational English-medium, `Bikaner` — verified against `home` (`2403`) and `about` (`1775`).
  - **Board Results**: `Class X CBSE Board Result` (`WhatsApp-Image-2026-05-26-at-10.54.18-AM.jpeg`) and `Class XII CBSE Board Result` (`WhatsApp-Image-2026-05-25-at-2.34.00-PM-2.jpeg`) — verified against live homepage links.
  - **Parent Testimonials**: Confirmed **no genuine parent testimonials** exist in the WordPress REST API (`/SBR/v1/reviews/google` returns `404`). Per project rules, no fake testimonials were invented or rendered.
  - **Unmigrated Homepage Items Noted for Stage 5/6**: Live homepage (`2403`) also includes an embedded campus YouTube video (`https://youtu.be/ZfWffGPXv9I`), 20 Instagram post/reel links (`@rsvhrsec`), and a "Why Choose RSV School Bikaner" 5-point list (`Affordability`, `Academics`, `Inspiring Student Life`, `Holistic Development`, `Innovative teaching method`).

---

## 2. Leadership Messages & Portraits Verification

All 4 leadership profiles in `HomePage` (`src/app/page.tsx`) are fetched directly from their WordPress pages (`content.rendered`):
1. **Founder**: `Late Shri Ram Narayan Swami` (`founders-message`, ID `3950`, portrait `IMG_3315-768x1024.jpg`) — **Verified 200 OK**
2. **CMD**: `Subhash Swami` (`cmds-message`, ID `3951`, portrait `cmd-768x512.jpg`) — **Verified 200 OK**
3. **CEO**: `Aditya Swami` (`ceos-message`, ID `3952`, portrait `ceo-768x1152.jpg`) — **Verified 200 OK**
4. **Academic Director (MD)**: `Smt. Nidhi Swami` (`directors-message-academics`, ID `3953`, portrait `md-768x1152.jpg`) — **Verified 200 OK**

---

## 3. Milestones, Dates & Institutional Facts Verification

All milestones rendered on the homepage match `about` (`id: 1775`) and `home` (`id: 2403`):
- **1959**: Founded at Roshni Garh, Bikaner by Late Shri Ram Narayan Swami.
- **1990**: Affiliated with Rajasthan Board of Secondary Education (RBSE).
- **1997**: Relocated to JNV Colony, Bikaner (`5-D-97, Sector 5, Jai Narayan Vyas Colony, Bikaner, Rajasthan 334001`).
- **April 1, 2005**: Granted CBSE Affiliation (`1730214`).
- **65+ Years**: Derived from 1959 founding year (and MD's message stating "over 60 years of academic excellence").
- **Note**: Original site's unconfigured Elementor counters (`1 % RESULTS`, `1 % Sport Activities`, `1 % Reviews`) were **not** copied; only verified institutional numbers and live API counts (`totalPagesCount`, `totalPdfCount`) are used.

---

## 4. URL, Image, PDF & External Link Verification

All **15 homepage images**, **12 official PDFs**, and **4 external portals** were tested via HTTP `HEAD`:
- **15 / 15 Images**: `200 OK`
- **12 / 12 Official PDFs**: `200 OK`
- **External Links**:
  - `https://app.studybase.in/login` (Pay Fee): `200 OK`
  - `https://www.instagram.com/rsvhrsec/`: `200 OK`
  - `https://www.facebook.com/RSVHrSec/`: `200 OK`
  - `https://alumni.rsvschools.com/`: `FAIL (fetch failed)` — external subdomain is currently down/unreachable on the school's DNS/hosting.
- **Internal Routes**: Links in `SiteHeader`, `SiteFooter`, and `HomeClient` (e.g., `/about`, `/procedure`, `/aadmission-form`, `/mandatory-public-disclosure`, `/blog`, `/photo-gallery`, `/contact-us`) are wired to the Stage 5/6 route architecture and will be implemented in Stage 5.

---

## 5. Errors Discovered & Fixed During Verification

1. **Next.js Data Cache >2MB Warning Fixed (`src/lib/wp-api.ts`)**:
   - *Issue*: `getPagesBySlugs` previously fetched `/wp-json/wp/v2/pages?per_page=100` (`4.72 MB`), triggering `Failed to set Next.js data cache ... items over 2MB can not be cached`.
   - *Fix*: Refactored `getPagesBySlugs` to fetch each required slug in parallel (`GET /pages?slug=<slug>`), keeping every cached response well under the 2MB limit.
2. **Hardcoded `totalPagesCount` Replaced (`src/lib/wp-api.ts`, `src/app/page.tsx`)**:
   - *Issue*: `totalPagesCount={51}` was hardcoded in `src/app/page.tsx`.
   - *Fix*: Added `getPagesCount()` reading `X-WP-Total` from `GET /pages?per_page=1&_fields=id`.
3. **Hardcoded Facility Images Replaced (`src/app/page.tsx`)**:
   - *Issue*: The 8 facility cards used static image URLs instead of reading from their respective WordPress pages.
   - *Fix*: `HomePage` now fetches `school-building`, `laboratories`, `auditoriums`, `sports`, `digital-class`, `soft-play-area`, `music`, and `fun-and-learn` and extracts each page's primary image dynamically via `extractImagesFromHtml()`.

---

## 6. Responsive Layout, Animations & Build Verification

- **Responsive Design**: Verified grid breakpoints (`grid-cols-1`, `sm:`, `md:`, `lg:`, `xl:`) across mobile, tablet, and desktop, including mobile slide-down navigation drawer and responsive typography.
- **Animations**: Verified `RevealSection`, `AnimatedCounter`, `ParallaxFrame`, and `SiteHeader` dropdowns/drawer all use Framer Motion with `useReducedMotion()` support.
- **Production Build (`npm run build`)**: Exited with code `0` in `4.1s` compile time, zero TypeScript errors, zero cache warnings, and `/` prerendered cleanly (`17.3 kB`, `165 kB` First Load JS, `Revalidate: 5m`).
