# RSV Backend Requirements

1. **Admission Status Tracker (`/admissions/tracker`)**: PostgreSQL/MySQL database + generated application reference numbers + SMS/Email gateway.
2. **Alumni Registration & Directory (`/rsv-alumni`)**: Database table + admin moderation workflow (or restoration of `https://alumni.rsvschools.com/`).
3. **Parent & Student Portal (`/portal`)**: Official Studybase API/SSO credentials if live attendance/receipts/results are to be embedded (currently handled externally on `https://app.studybase.in/login`).
4. **Dynamic Notices & Exam Schedules (`/notices`)**: WordPress Custom Post Type (`notices` / `exam_schedules`) or headless CMS collection.
5. **Local Image Assets (`public/wp-content/uploads/`)**: Copy `wp-content/uploads/` from Hostinger File Manager into `d:\MS_WORLD_01\rsv\public\wp-content\uploads\` to eliminate Hostinger `ERR_CONNECTION_RESET`.
