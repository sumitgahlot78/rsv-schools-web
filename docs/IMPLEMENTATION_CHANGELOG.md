# Implementation Changelog — RSV Group of Schools Upgrade

**Updated:** 2026-12-12  
**Target Site:** `https://rsv.journeysafari.com/`

## 2026-12-12 Post-Implementation Audit & Fixes
1. **SEO Canonicals, `noindex` & JSON-LD (`src/app/layout.tsx`, `src/app/sitemap.ts`, static route pages):**
   - **Change:** Removed inherited `alternates.canonical: './'` from `layout.tsx`; added explicit `alternates.canonical` on `/`, `/aadmission-form`, `/blog`, `/careers`, `/contact-us`, `/mandatory-public-disclosure`, `/pay-fee`, and `/photo-gallery`; added `robots: { index: false, follow: true }` on `/search`, `/admissions/tracker`, and `/portal`; removed `/search` from `sitemap.ts`; added `logo`, CBSE `identifier` (`1730214`), and `<` escaping to `SCHOOL_JSON_LD`.
   - **Reason:** Prevent non-root pages from canonicalizing to `/` and avoid `noindex` URLs in `sitemap.xml`.
   - **Verification:** `npm run build` (`62/62`) + live `next start` HTML canonical & sitemap assertions passed.
2. **Campus Video Privacy & Fallback (`src/components/home/HomeClient.tsx`):**
   - **Change:** Switched iframe `src` to `https://www.youtube-nocookie.com/embed/ZfWffGPXv9I?rel=0` and added a direct `Watch on YouTube` fallback link (`https://youtu.be/ZfWffGPXv9I`).
   - **Reason:** Privacy-conscious embed and graceful fallback if iframe is blocked.
   - **Verification:** Verified in rendered `/` HTML.
3. **Quick Enquiry Modal Accessibility & Validation (`src/components/forms/QuickEnquiryModal.tsx`):**
   - **Change:** Added `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-label`s on all fields, focus restoration on close (`previousFocusRef`), `aria-live` feedback, and client-side 10-digit mobile + email validation.
   - **Reason:** Full keyboard/screen-reader accessibility and input validation before `/api/forms/submit`.
   - **Verification:** `npx tsc --noEmit` and `npm run build` passed.
4. **Mobile Drawer Search (`src/components/layout/SiteHeader.tsx`):**
   - **Change:** Added `Search Website` link (`/search`) inside the mobile navigation drawer closing the drawer on click.
   - **Reason:** Ensure mobile drawer users can navigate directly to `/search`.
   - **Verification:** `npx tsc --noEmit` and `npm run build` passed.
5. **Local-First Media Architecture (`src/lib/media-resolver.ts`, `src/lib/wp-api.ts`, `src/components/ui/ResilientImage.tsx`):**
   - **Change:** Implemented `getLocalMediaUrl()` (`fs.existsSync` + non-zero size check in `public/wp-content/uploads/`), staging-domain normalization, path-traversal guard, and capped `ResilientImage` retries (`MAX_EXTERNAL_RETRIES = 2`).
   - **Reason:** Serve local images when exported from Hostinger and avoid infinite retry loops.
   - **Verification:** `npm run build` passed; physical asset export pending Hostinger File Manager ZIP.
