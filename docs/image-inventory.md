# Image Inventory — RSV Group of Schools

**Total Media Items in `/wp-json/wp/v2/media`:** 619
- `image/jpeg`: **449**
- `image/png`: **85**
- `image/svg+xml`: **34**
- `image/gif`: **3**
- *(Plus 43 PDFs and 5 MP4 videos)*

## Image Delivery & Optimization
- All WordPress media URLs are served via `next/image` (`remotePatterns: rsvschools.com/wp-content/uploads/**`).
- Legacy staging URLs (`sienna-nightingale-994985.hostingersite.com`) are automatically rewritten to `https://rsvschools.com` in `normalizeMediaUrl()`.
- Elementor placeholder images (`elementor/assets/images/placeholder.png`) are automatically filtered out by `extractImagesFromHtml()`.
- **Photo Gallery (`/photo-gallery`)**: Paginates through all 449 JPEG images (`24` per page) with interactive full-screen lightbox.
- **Inner Pages**: Each page extracts and renders its own `content.rendered` photography in a responsive gallery with lightbox zoom.
