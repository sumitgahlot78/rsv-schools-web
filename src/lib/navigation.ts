export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  children?: NavItem[];
}

export const SCHOOL_CONTACT = {
  name: 'RSV Group of Schools',
  shortName: 'RSV School',
  tagline: 'Shaping Bright Futures Since 1959',
  cbseAffiliation: '1730214',
  society: 'Rashtra Sahayak Vidhyalaya Samiti (Regd. 1958)',
  address: '5-D-97, Sector 5, Jai Narayan Vyas Colony, Bikaner, Rajasthan 334001',
  officePhone: '0151-2220411',
  admissionPhone: '+91-6378127075',
  hrPhone: '+91-7230905777',
  email: 'rsvenquiry@gmail.com',
  instagram: 'https://www.instagram.com/rsvhrsec/',
  facebook: 'https://www.facebook.com/RSVHrSec/',
  payFeePortal: 'https://app.studybase.in/login',
  alumniPortal: 'https://alumni.rsvschools.com/',
  alumniPortalAvailable: false,
  prospectusPdf:
    'https://rsvschools.com/wp-content/uploads/2026/02/RSV-prospectus_20260210_125441_0000.pdf',
  prePrimaryProspectusPdf:
    'https://rsvschools.com/wp-content/uploads/2025/06/RSV-Prospectus-Pre-Primary-14.02.25.pdf',
  logoUrl:
    'https://rsvschools.com/wp-content/uploads/2025/06/RSV_FINAL_LOGO_JPG_FILE___2_-removebg-preview-1-2-1.png',
  faviconUrl:
    'https://rsvschools.com/wp-content/uploads/2025/06/cropped-RSV_FINAL_LOGO_JPG_FILE___2_-removebg-preview-1.png',
};

export const PRIMARY_NAV: NavItem[] = [
  { label: 'HOME', href: '/' },
  {
    label: 'ABOUT RSV',
    href: '/about',
    children: [
      { label: 'About RSV Group', href: '/about' },
      { label: "Founder's Message", href: '/founders-message' },
      { label: "CMD's Message", href: '/cmds-message' },
      { label: "CEO's Message", href: '/ceos-message' },
      { label: "MD's Message", href: '/directors-message-academics' },
      { label: 'Our Mission', href: '/our-mission' },
      { label: 'Our Vision', href: '/our-vision' },
    ],
  },
  {
    label: 'ACADEMICS',
    href: '/accomplishment-academics',
    children: [
      { label: 'Academic Overview', href: '/accomplishment-academics' },
      { label: 'Curriculum', href: '/curriculum' },
      { label: 'Courses & Streams', href: '/courses' },
      { label: 'Career Counselling', href: '/career-counsling' },
    ],
  },
  {
    label: 'CAMPUS LIFE',
    href: '/school-campus',
    children: [
      { label: 'School Campus', href: '/school-campus' },
      { label: 'School Building', href: '/school-building' },
      { label: 'Laboratories', href: '/laboratories' },
      { label: 'Digital Classrooms', href: '/digital-class' },
      { label: 'Library & Auditoriums', href: '/library' },
      { label: 'Sports', href: '/sports' },
      { label: 'Beyond Academics', href: '/beyond-academics' },
      { label: 'Soft Play & Music', href: '/soft-play-area' },
    ],
  },
  {
    label: 'ACHIEVEMENTS',
    href: '/academics-2',
    children: [
      { label: 'Academic Honours', href: '/academics-2' },
      { label: 'Sports Achievements', href: '/sports-achievements' },
      { label: 'Enrichment Programs', href: '/enrichment-programs' },
      { label: 'Industry Expert Program', href: '/industry-expert-program' },
      { label: 'A Gateway to IMA', href: '/a-gateway-to-ima' },
    ],
  },
  {
    label: 'ADMISSIONS',
    href: '/procedure',
    children: [
      { label: 'Admission Procedure', href: '/procedure' },
      { label: 'Online Admission Form', href: '/aadmission-form' },
      { label: 'Application Tracker (Demo)', href: '/admissions/tracker' },
      { label: 'Fee Structure', href: '/fee-structure' },
      { label: 'Pay Fee Online', href: '/pay-fee' },
      { label: 'Book List 2026–27', href: '/book-list-2025-26' },
      { label: 'School Prospectus', href: '/prospectus' },
    ],
  },
  {
    label: 'RESOURCES',
    href: '/mandatory-public-disclosure',
    children: [
      { label: 'Mandatory Public Disclosure', href: '/mandatory-public-disclosure' },
      { label: 'Notices & Exam Schedule', href: '/notices' },
      { label: 'Parent & Student Portal', href: '/portal' },
      { label: 'News & Blog', href: '/blog' },
      { label: 'Photo Gallery', href: '/photo-gallery' },
      { label: 'School & Holiday Calendars', href: '/school-calendar' },
      { label: 'Careers at RSV', href: '/careers' },
      { label: 'RSV Alumni', href: '/rsv-alumni' },
      {
        label: 'Annual Report (PDF)',
        href: 'https://rsvschools.com/wp-content/uploads/2026/08/ANNUAL-REPORT-.pdf',
        external: true,
      },
      {
        label: 'School Circulars (PDF)',
        href: 'https://rsvschools.com/wp-content/uploads/2026/08/SCHOOL-CIRCULARS-.pdf',
        external: true,
      },
    ],
  },
  { label: 'CONTACT', href: '/contact-us' },
];

export const OFFICIAL_DOCUMENTS = [
  {
    title: 'Mandatory Disclosure Details (SARAS 7.0)',
    category: 'CBSE Disclosure',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/Mandatory-Disclosure-Details-_-SARAS-7.0.pdf',
  },
  {
    title: 'School Circulars (2026–27)',
    category: 'Circulars',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/SCHOOL-CIRCULARS-.pdf',
  },
  {
    title: 'Annual Report',
    category: 'Governance',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/ANNUAL-REPORT-.pdf',
  },
  {
    title: 'School Management Committee (SMC 2026)',
    category: 'Governance',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/SMC-2026-2.pdf',
  },
  {
    title: 'Fee Structure (2026–27)',
    category: 'Admissions',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/FEE-STRUCTURE-pdfa-1a.pdf',
  },
  {
    title: 'Final Academic Calendar 2026',
    category: 'Calendar',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/FINAL-CALENDAR-2026-pdfa-1b.pdf',
  },
  {
    title: 'Last 3-Year Board Results',
    category: 'Results',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/RESULT-pdfa-1a.pdf',
  },
  {
    title: 'Self Affidavit of School',
    category: 'Governance',
    url: 'https://rsvschools.com/wp-content/uploads/2025/06/AFFIDAVIT-.pdf',
  },
  {
    title: 'T.C. Sample Format',
    category: 'Admissions',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/T-C-FORMAT-.pdf',
  },
  {
    title: 'Student Strength (2026–27)',
    category: 'Governance',
    url: 'https://rsvschools.com/wp-content/uploads/2026/08/STUDENT-STRENGTH-2026-27-2-Copy.pdf',
  },
];
