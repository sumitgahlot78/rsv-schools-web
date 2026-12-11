# RSV Media Initial Audit

**Project Directory:** `d:\MS_WORLD_01\rsv`  
**Audit Date:** 2026-12-12

## 1. Existing Media Architecture
- **Framework:** Next.js `15.5.29` (App Router) with `images: { unoptimized: true }` in `next.config.ts`.
- **Rendering Component:** `src/components/ui/ResilientImage.tsx` wrapping `next/image`.
- **URL Resolver:** `src/lib/media-resolver.ts` (`getLocalMediaUrl()`) wired into `src/lib/wp-api.ts` (`normalizeMediaUrl()`).
- **Local Media Directory:** `d:\MS_WORLD_01\rsv\public\wp-content\uploads\` currently contains **0 files** (`Pending Manual Action`).

## 2. External Dependencies & Observed Errors
- **Source Host:** `https://rsvschools.com/wp-content/uploads/` (Hostinger).
- **Previously Observed Errors:** `net::ERR_CONNECTION_RESET` on simultaneous browser bursts and `502`/`ECONNRESET` on server-side proxy attempts.
- **Status:** Local-first resolution architecture is **Completed**; physical file export from Hostinger File Manager is **Pending Manual Action**.
