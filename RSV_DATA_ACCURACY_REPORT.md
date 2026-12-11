# RSV Data Accuracy Report

**Audit Date:** 2026-12-12  
**Primary Source of Truth:** `https://rsvschools.com/` (`/wp-json/wp/v2/`)

## 1. Verified Official School Information
- **School Name:** RSV Group of Schools (`RSV Hr. Sec. School`) — Verified
- **Address:** `5-D-97, Sector 5, Jai Narayan Vyas Colony, Bikaner, Rajasthan 334001` — Verified
- **Office Phone:** `0151-2220411` — Verified
- **Admission Helpline:** `+91-6378127075` — Verified
- **HR Contact:** `7230905777` (`+91-7230905777`) — Verified
- **Email:** `rsvenquiry@gmail.com` — Verified
- **CBSE Affiliation Number:** `1730214` (since April 1, 2005) — Verified
- **Establishment Year:** `1959` (Roshni Garh → 1990 RBSE → 1997 JNV Colony → 2005 CBSE) — Verified

## 2. Corrections Made & Conflicts Resolved
1. **Unverified `65+ Years` Age Counter Removed (`HomeClient.tsx`)**: Replaced `65+` with `"Established in 1959"` and `"Nursery – XII / Co-Educational English Medium"` since the exact founding day/month in 1959 is not published.
2. **Unconfigured `1 %` Counters (`rsvschools.com`)**: Never restored; replaced with verified `1959`, `Nursery – XII`, `1730214`, and live WP API counts.
3. **Self Affidavit PDF (`AFFIDAVIT-.pdf`, ID `4921`)**: Confirmed `OFFICIAL_DOCUMENTS` in `src/lib/navigation.ts` points to `AFFIDAVIT-.pdf` (fixing `rsvschools.com`'s mislink to `SMC-2026-1.pdf`).
4. **Staging URLs (`sienna-nightingale-994985.hostingersite.com`)**: Normalized to `https://rsvschools.com/` via `normalizeMediaUrl()`.
5. **Dummy Blog Excerpts**: Ignored WP template German tuition-fee excerpts; `blog/page.tsx` and `page.tsx` extract clean text from `content.rendered`.
6. **Centralized History Timeline (`src/data/school-history.ts`)**: Centralized the 4 verified milestones (`1959`, `1990`, `1997`, `2005`).

## 3. Items Requiring School Confirmation
- Exact founding day/month in 1959.
- Approved parent/alumni testimonials (`"Parent & Alumni Stories Coming Soon"` placeholder active).
- Active faculty vacancies and official exam schedule dates.
