# Image & Document Audit — Website A vs Website B

## 1. Document (PDF) Audit
- **Total PDFs in Website B Media Library:** `43` (`GET /wp-json/wp/v2/media?mime_type=application/pdf`).
- **Website A Coverage (`/mandatory-public-disclosure`):** `100%` of SARAS 7.0 statutory disclosures (15 PDFs), governance PDFs (SMC, Annual Report, T.C Sample, Circulars, Self Affidavit, School Strength, Fee Committee), Prospectus, Pre-Primary Brochure, and Book Lists (2026–27) are indexed with search, category filter, inline preview modal, and direct download.
- **HTTP Status:** All 12 core PDFs tested returned `200 OK`.

## 2. Image Audit
- **Total Images in Website B Media Library:** `571` (`449` JPEG, `85` PNG, `34` SVG, `3` GIF).
- **Official Logo & Favicon:** Identified `RSV_FINAL_LOGO_JPG_FILE___2_-removebg-preview-1-2-1.png` (`337×337` transparent PNG) and `cropped-RSV_FINAL_LOGO_JPG_FILE___2_-removebg-preview-1.png` (`512×512` transparent PNG) and integrated into Header, Footer, Favicon, and Open Graph metadata.
- **Delivery Issue Identified:** `rsvschools.com` (Hostinger) drops concurrent browser/server connections (`net::ERR_CONNECTION_RESET`) and blocks Render's server IPs (`502`).
- **Mitigation Implemented:** `images.unoptimized: true` + `<ResilientImage>` staggered retry (`?rsv_retry=1..3`).
- **Permanent Resolution Pending:** Copy `wp-content/uploads/` from Hostinger File Manager into `d:\MS_WORLD_01\rsv\public\wp-content\uploads\` (`0` files currently present locally).
