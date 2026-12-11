# External Image Dependency Report — RSV Group of Schools

**Scan Scope:** `d:\MS_WORLD_01\rsv\src\**\*` + WordPress REST API (`https://rsvschools.com/wp-json/wp/v2/`)

## 1. Static / Fallback References in `src/` (51 Total `wp-content/uploads/` URLs)
- **`src/lib/navigation.ts`**:
  - `logoUrl` (`RSV_FINAL_LOGO_JPG_FILE___2_-removebg-preview-1-2-1.png`)
  - `faviconUrl` (`cropped-RSV_FINAL_LOGO_JPG_FILE___2_-removebg-preview-1.png`)
  - 12 PDF document links (`ANNUAL-REPORT-.pdf`, `SCHOOL-CIRCULARS-.pdf`, `Mandatory-Disclosure-Details-_-SARAS-7.0.pdf`, `SMC-2026-2.pdf`, `FEE-STRUCTURE-pdfa-1a.pdf`, `FINAL-CALENDAR-2026-pdfa-1b.pdf`, `RESULT-pdfa-1a.pdf`, `AFFIDAVIT-.pdf`, `T-C-FORMAT-.pdf`, `STUDENT-STRENGTH-2026-27-2-Copy.pdf`, `RSV-prospectus_20260210_125441_0000.pdf`, `RSV-Prospectus-Pre-Primary-14.02.25.pdf`)
- **`src/app/page.tsx`**: 17 fallback/default image URLs (Hero, About, 4 Leadership portraits, 8 Facilities, 2 Board Results).
- **`src/app/photo-gallery/page.tsx`**: 18 curated fallback campus image URLs.
- **`src/app/blog/page.tsx`**: 1 fallback image URL (`85-scaled.jpg`).

## 2. Dynamic WordPress API Image Sources
- **`src/lib/wp-api.ts` (`extractImagesFromHtml`, `proxyImageUrl`)**: Extracts `<img>` URLs from WordPress `content.rendered` on all 51 pages and 5 posts.
- **`src/lib/content-parser.ts` (`parseWordPressContent`)**: Extracts `<img>` URLs for `RichContentRenderer` across `[slug]/page.tsx` and `blog/[slug]/page.tsx`.
- **`src/app/blog/page.tsx` & `src/app/blog/[slug]/page.tsx`**: Uses `_embedded['wp:featuredmedia'][0].source_url`.
- **`src/app/photo-gallery/page.tsx`**: Uses `getMediaPage(1, 100, 'image/jpeg')`.

## 3. Components Rendering Images
- `SiteHeader.tsx` (Official Logo via `ResilientImage`)
- `SiteFooter.tsx` (Official Logo via `ResilientImage`)
- `HomeClient.tsx` (Hero, About, Leadership, Facilities, Board Results, Latest News, Photo Gallery Strip)
- `GalleryClient.tsx` (Photo Gallery Grid + Lightbox)
- `RichContentRenderer.tsx` (All dynamic inner-page galleries + Lightbox)
- `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/[slug]/page.tsx`
