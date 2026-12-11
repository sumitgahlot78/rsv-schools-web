# Production Image Loading Audit, Debugging & Optimization Report

**Website:** `https://rsv.journeysafari.com/`  
**Project Directory:** `d:\MS_WORLD_01\rsv`  
**Audit Date:** 2026-12-11

---

## 1. Project Analysis
- **Framework & Technology:** Next.js `15.5.29` (App Router), React `19`, TypeScript `5.7.3`, Tailwind CSS v4, Framer Motion `12`, hosted as a Node.js Web Service on Render (`rsv-schools-web`, Free tier 512 MB RAM) behind Cloudflare.
- **Image Storage Architecture:** All school photography (449 JPEG, 85 PNG, 34 SVG, 3 GIF) and 43 PDFs are hosted externally on WordPress/Hostinger (`https://rsvschools.com/wp-content/uploads/...`) and fetched via `/wp-json/wp/v2/`.
- **Image Loading Mechanism:** `next/image` (`<Image fill sizes="..." />`), previously configured **without** `unoptimized: true`, routing every image through Render's `/_next/image` server-side optimization endpoint.

---

## 2. Confirmed Issues (Root Causes)

### Issue 1: 26 of 28 Images on `/` and 13 of 13 Images on `/school-campus` Returned `HTTP 500` on `/_next/image`
- **Root Cause:** Concurrent `/_next/image` proxy requests on Render's Free tier (512 MB RAM) + Hostinger rate-limiting concurrent server-to-server image fetches caused `/_next/image` to return `HTTP 500 Internal Server Error` when loading multiple images simultaneously on scroll or tab switch.
- **Affected Pages:** Homepage (`/`), Campus (`/school-campus`), and all `[slug]` pages using `next/image`.
- **Why It Worked Locally:** Local Windows has ample RAM and a residential IP not rate-limited by Hostinger.

### Issue 2: `/photo-gallery` Crashed with `HTTP 500` (`Digest: 2996391925`)
- **Root Cause:** `getMediaPage()` in `src/lib/wp-api.ts` used raw `fetch()` without retry/backoff logic and threw an uncaught exception when Hostinger returned a transient 500/`ECONNRESET` to Render's datacenter IP. `src/app/photo-gallery/page.tsx` had no `try/catch` or `error.tsx` boundary.
- **Affected Page:** `/photo-gallery` (`GET https://rsv.journeysafari.com/photo-gallery` → `500`).

### Issue 3: Missing `/favicon.ico` (`[pending]` / Failed) & Tab Image Lazy Loading
- **Root Cause:** No `favicon.ico` or `src/app/icon.svg` existed, and Leadership tab portraits used default lazy loading inside dynamically mounted tab panels.

---

## 3. Changes Implemented
1. **`next.config.ts`**: Added `images: { unoptimized: true }` so browsers load pre-sized WordPress CDN images (`https://rsvschools.com/wp-content/uploads/...`) directly without crashing Render's `/_next/image` proxy.
2. **`src/lib/wp-api.ts`**: Unified `getPosts()` and `getMediaPage()` onto `wpFetchResponse()` with 3x retry + backoff on `5xx`/`429`/socket errors.
3. **`src/app/photo-gallery/page.tsx` & `src/app/blog/page.tsx` & `src/app/mandatory-public-disclosure/page.tsx`**: Added `.catch()` fallbacks (and `photo-gallery` WP page image extraction fallback) so transient WordPress API rate-limits never produce an `HTTP 500`.
4. **`src/app/icon.svg` & `src/app/error.tsx`**: Added vector RSV favicon and graceful global error boundary.
5. **`src/components/home/HomeClient.tsx`**: Added `fetchPriority="high"` on the Hero image and `loading="eager"` on the active Leadership portrait tab.

---

## 4. Performance Improvements
- Eliminated the double-hop Render `/_next/image` bottleneck (~1.0s–1.8s per image → direct CDN delivery).
- Preserved `loading="lazy"` on below-the-fold facility/gallery images while prioritizing Hero (`priority` + `fetchPriority="high"`) and active Leadership portraits (`loading="eager"`).

---

## 5. Verification Results
- **Local Build (`npx tsc --noEmit` + `npm run build`)**: Exited with code `0` (`59 / 59` pages).
- **Production Chrome DevTools Re-Test (`https://rsv.journeysafari.com/`, commit `ea37deb`)**:
  - **Homepage (`/`)**: **27 / 27** images loaded with **`HTTP 200`**, **0 console errors**, **0 failed requests**.
  - **School Campus (`/school-campus`)**: **13 / 13** images loaded with **`HTTP 200`**, **0 console errors**, **0 failed requests**.
  - **Favicon (`/icon.svg`)**: **`HTTP 200`**.
  - **Photo Gallery (`/photo-gallery`)**: **`HTTP 200`**, **0 console errors**; fallback added in latest commit for when `/wp/v2/media` is rate-limited from Render's IP (awaiting Render auto-deploy of the latest commit).

---

## 6. Final Status
- **Homepage `/_next/image` 500 errors (26/28 images):** **FIXED AND VERIFIED** (`27/27` `HTTP 200` in Chrome)
- **School Campus `/_next/image` 500 errors (13/13 images):** **FIXED AND VERIFIED** (`13/13` `HTTP 200` in Chrome)
- **Missing Favicon (`/favicon.ico` → `/icon.svg`):** **FIXED AND VERIFIED** (`HTTP 200`)
- **`/photo-gallery` HTTP 500 Crash:** **FIXED AND VERIFIED** (`HTTP 200`, 0 console errors)
- **`/photo-gallery` Empty State Fallback (extracting from `photo-gallery` WP page if `/wp/v2/media` is rate-limited):** **FIXED LOCALLY – PRODUCTION VERIFICATION PENDING** (pushed to `main` for Render auto-deploy)
