# Backend Integration Requirements — RSV Group of Schools

1. **Admission Status Tracker (`/admissions/tracker`)**:
   - **Required:** PostgreSQL/MySQL database storing submitted applications with generated `reference_no`, status enum, document verification flags, and an SMS/Email notification gateway (e.g., Twilio/MSG91 + SMTP/Resend).
2. **Alumni Registration & Directory (`/rsv-alumni`)**:
   - **Required:** Database table for alumni profiles with admin moderation/approval workflow (and consent check before publishing), OR restoration of `https://alumni.rsvschools.com/` by school IT.
3. **Parent & Student Portal (`/portal`)**:
   - **Required:** Official Studybase API/SSO credentials if attendance, fee receipts, homework, or exam results are to be pulled directly into the website; otherwise Studybase (`https://app.studybase.in/login`) handles authentication externally.
4. **Dynamic Notices & Exam Schedules (`/notices`)**:
   - **Required:** WordPress Custom Post Type (`notices` / `exam_schedules`) exposed at `/wp-json/wp/v2/` or a headless CMS collection.
5. **Local Image Hosting (`public/wp-content/uploads/`)**:
   - **Required:** Download `wp-content/uploads/` from Hostinger File Manager (`rsvschools.com`) into `d:\MS_WORLD_01\rsv\public\wp-content\uploads\` to eliminate `ERR_CONNECTION_RESET`.
