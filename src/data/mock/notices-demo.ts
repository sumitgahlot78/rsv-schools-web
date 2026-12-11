export interface DemoNoticeItem {
  id: string;
  title: string;
  date: string;
  category: 'Admission' | 'Examination' | 'Holiday' | 'Event';
  session: string;
  summary: string;
}

export const DEMO_NOTICES: DemoNoticeItem[] = [
  {
    id: 'demo-notice-1',
    title: 'Sample Notice: Unit Assessment Schedule Preview',
    date: 'Sample Date',
    category: 'Examination',
    session: '2026–2027',
    summary:
      'Sample preview entry demonstrating how categorized examination notices will appear once connected to a WordPress Notices CPT or school CMS.',
  },
  {
    id: 'demo-notice-2',
    title: 'Sample Notice: Parent-Teacher Interaction Schedule Preview',
    date: 'Sample Date',
    category: 'Event',
    session: '2026–2027',
    summary:
      'Sample preview entry for upcoming parent-teacher interactions. Official circulars are always published in the Official PDF repository above.',
  },
];

export const DEMO_EXAM_SCHEDULE = [
  { classRange: 'Classes I – V (Sample)', examName: 'Term Assessment (Sample)', window: 'To be announced via Official Circulars' },
  { classRange: 'Classes VI – VIII (Sample)', examName: 'Mid-Term Examination (Sample)', window: 'To be announced via Official Circulars' },
  { classRange: 'Classes IX – XII (Sample)', examName: 'Pre-Board / Term Exam (Sample)', window: 'To be announced via Official Circulars' },
];
