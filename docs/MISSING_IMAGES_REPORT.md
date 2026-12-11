# Missing Images Report — RSV Group of Schools

**Audit Date:** 2026-12-12  
**Project Directory:** `d:\MS_WORLD_01\rsv\`  
**Target Local Media Directory:** `d:\MS_WORLD_01\rsv\public\wp-content\uploads\`

---

## 1. Current Local Media Status
- **Local Files Present in `public/wp-content/uploads/`:** `0`
- **External Media Dependency:** All WordPress media assets (official logo, favicon, leadership portraits, campus photos, gallery images, and PDFs) still fall back to `https://rsvschools.com/wp-content/uploads/...`.
- **Root Cause / Blocker:** The origin Hostinger server (`rsvschools.com`) resets automated download requests from this environment (`ECONNRESET` / `SEC_E_UNTRUSTED_ROOT`).

## 2. Implemented Mitigation in Next.js
- `src/lib/media-resolver.ts` (`getLocalMediaUrl()`) checks `public/wp-content/uploads/` (`fs.existsSync` + non-zero file size) and serves `/wp-content/uploads/...` locally whenever a file exists, while safely retaining `https://rsvschools.com/wp-content/uploads/...` otherwise.
- `src/components/ui/ResilientImage.tsx` attempts local-first loading, falls back to remote with capped retries (`MAX_EXTERNAL_RETRIES = 2`), and renders a clean `ImageOff` fallback UI if both fail.

## 3. Required Manual Action (Hostinger File Manager)
1. Log in to **Hostinger hPanel** for `rsvschools.com` → **Files → File Manager**.
2. Open `public_html/wp-content/` and compress the `uploads` directory into `uploads.zip`.
3. Download `uploads.zip` and extract it directly into:
   `d:\MS_WORLD_01\rsv\public\wp-content\uploads\`
   (preserving `YYYY/MM/filename.ext` folder structure).
4. Re-run `npm run build` — `getLocalMediaUrl()` will automatically switch all matching image references to local `/wp-content/uploads/...` paths.
