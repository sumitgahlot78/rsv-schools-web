# RSV Media Implementation Changelog

1. **`src/lib/media-resolver.ts`** *(Created)*: Implemented `getLocalMediaUrl()` with staging-domain normalization, path-traversal guard, `decodeURIComponent` safety, and `fs.existsSync` + non-zero size verification before returning `/wp-content/uploads/...`.
2. **`src/lib/wp-api.ts`** *(Modified)*: Wired `normalizeMediaUrl()` to `getLocalMediaUrl()`.
3. **`src/components/ui/ResilientImage.tsx`** *(Modified)*: Added local-first remote fallback, capped external retries at 2 (`MAX_EXTERNAL_RETRIES = 2`), added unmount timer cleanup, and added a clean `ImageOff` fallback UI.
4. **Reports Created:** `RSV_MEDIA_INITIAL_AUDIT.md`, `RSV_IMAGE_INVENTORY.md`, `RSV_IMAGE_MIGRATION_REPORT.md`, `RSV_IMAGE_VERIFICATION_REPORT.md`, `RSV_PDF_AUDIT_REPORT.md`, `RSV_MEDIA_PERFORMANCE_REPORT.md`, `RSV_MEDIA_IMPLEMENTATION_CHANGELOG.md`.
