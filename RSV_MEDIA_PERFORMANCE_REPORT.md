# RSV Media Performance Report

- **`next.config.ts`:** `images: { unoptimized: true }` preserved (avoids Render Free Tier 512MB `/_next/image` 500s).
- **Local-First Resolution (`getLocalMediaUrl()`):** Automatically serves static files from `public/wp-content/uploads/` once exported from Hostinger, eliminating external roundtrips and `ERR_CONNECTION_RESET`.
- **Priority & Lazy Loading:** Hero (`priority`, `fetchPriority="high"`) and active Leadership portrait (`loading="eager"`) load immediately; below-the-fold facility/gallery images remain lazy-loaded.
- **Controlled Retries (`ResilientImage.tsx`):** Capped at `2` staggered retries (`600ms`, `1200ms`) with timer cleanup on unmount and graceful `ImageOff` fallback.
