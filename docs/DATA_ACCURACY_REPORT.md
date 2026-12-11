# Data Accuracy & Conflict Verification Report

| Field / Metric | Website B (`rsvschools.com`) | Website A (`rsv.journeysafari.com`) | Verification Source | Recommended Action |
| :--- | :--- | :--- | :--- | :--- |
| **Official School Name** | RSV Group of Schools / RSV Hr. Sec. School | RSV Group of Schools | `home` (`2403`), `about` (`1775`) | Verified — consistent |
| **Address** | 5-D-97, Sector 5, Jai Narayan Vyas Colony, Bikaner, Rajasthan 334001 | Same | Live footer & `contact-us` | Verified — consistent |
| **Phones** | Office `0151-2220411`, Admission `+91-6378127075`, HR `7230905777` | Same | Live footer | Verified — consistent |
| **Email** | `rsvenquiry@gmail.com` | Same | Live header & footer | Verified — consistent |
| **CBSE Affiliation No.** | `1730214` (since April 1, 2005) | `1730214` | `about` (`1775`) | Verified — consistent |
| **Establishment Year** | `1959` (Roshni Garh → 1990 RBSE → 1997 JNV Colony → 2005 CBSE) | `1959` | `about` (`1775`) | Verified — consistent |
| **Dynamic Homepage Counters** | `1 % RESULTS`, `1 % Sport Activities`, `1 % Reviews` *(unconfigured Elementor placeholders)* | `1959` Founded, `65+` Years, `1730214` CBSE, `43` Official PDFs (`51` Pages) | Live HTML + WP API `X-WP-Total` | Keep Website A's verified counters; never restore `1 %` placeholders |
| **Self Affidavit Header Link** | Points to `SMC-2026-1.pdf` *(mislinked)* | Points to `AFFIDAVIT-.pdf` *(fixed)* | WP Media `id: 4921` | Keep Website A's fix |
| **Staging URLs (`sienna-nightingale-994985.hostingersite.com`)** | Present in `/prospectus/` & `/mandatory-public-disclosure/` | Rewritten to `rsvschools.com` | `normalizeMediaUrl()` | Keep Website A's fix |
| **Blog Excerpts** | Dummy template text (German tuition fees) | Extracted from `content.rendered` | `/wp/v2/posts` | Keep Website A's fix |
| **Alumni Subdomain** | `https://alumni.rsvschools.com/` *(unreachable)* | Preserved link + Alumni Meet 2025 video | DNS/HTTP check | School IT must restore `alumni.rsvschools.com` DNS/hosting |
