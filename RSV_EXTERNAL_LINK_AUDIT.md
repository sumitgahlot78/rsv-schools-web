# RSV External Link Audit

| External URL | Purpose | Availability / Status | Handling in App |
| :--- | :--- | :---: | :--- |
| `https://app.studybase.in/login` | Online Fee Payment & Parent/Student Login | `200 OK` | Linked in Header, Footer, `/pay-fee`, `/portal` |
| `https://www.instagram.com/rsvhrsec/` | Official Instagram | `200 OK` | Linked in Header, Footer, Homepage, JSON-LD |
| `https://www.facebook.com/RSVHrSec/` | Official Facebook | `200 OK` | Linked in Footer, JSON-LD |
| `https://youtu.be/ZfWffGPXv9I` | Official Campus Video | `200 OK` | Embedded on Homepage (`/`) |
| `https://youtu.be/Ih2zxfbOUkw` | Alumni Meet 2025 Video | `200 OK` | Embedded on `/rsv-alumni` |
| `https://alumni.rsvschools.com/` | External Alumni Portal | DNS resolves (`88.222.243.16`), GET fails/empty | `alumniPortalAvailable: false`; Footer links to `/rsv-alumni`; `/rsv-alumni` shows **"Alumni Portal Temporarily Unavailable"** |
| `https://wa.me/916378127075` | WhatsApp Admission Enquiry | URL-encoded verified helpline | `QuickContactBar.tsx` |
