export interface DemoApplicationRecord {
  referenceNo: string;
  studentName: string;
  applyingClass: string;
  session: string;
  submittedDate: string;
  currentStatus:
    | 'Application Received'
    | 'Under Review'
    | 'Documents Pending'
    | 'Documents Verified'
    | 'Shortlisted'
    | 'Admission Approved';
  documentStatus: string;
  decisionStatus: string;
  timeline: Array<{ step: string; date: string; completed: boolean }>;
}

export const DEMO_ADMISSION_RECORDS: DemoApplicationRecord[] = [
  {
    referenceNo: 'RSV-DEMO-2026-1042',
    studentName: 'Aarav Sharma (Sample Student)',
    applyingClass: 'Class VI',
    session: '2026–2027',
    submittedDate: '2026-03-14',
    currentStatus: 'Documents Verified',
    documentStatus: 'Birth Certificate & Previous Report Card Verified (Sample)',
    decisionStatus: 'Scheduled for Interaction',
    timeline: [
      { step: 'Application Received', date: '14 Mar 2026', completed: true },
      { step: 'Under Review', date: '16 Mar 2026', completed: true },
      { step: 'Documents Verified', date: '18 Mar 2026', completed: true },
      { step: 'Shortlisted', date: 'Pending', completed: false },
      { step: 'Admission Approved', date: 'Pending', completed: false },
    ],
  },
  {
    referenceNo: 'RSV-DEMO-2026-1089',
    studentName: 'Ananya Verma (Sample Student)',
    applyingClass: 'Nursery',
    session: '2026–2027',
    submittedDate: '2026-03-20',
    currentStatus: 'Under Review',
    documentStatus: 'Documents Pending Verification (Sample)',
    decisionStatus: 'In Progress',
    timeline: [
      { step: 'Application Received', date: '20 Mar 2026', completed: true },
      { step: 'Under Review', date: '21 Mar 2026', completed: true },
      { step: 'Documents Verified', date: 'Pending', completed: false },
      { step: 'Shortlisted', date: 'Pending', completed: false },
      { step: 'Admission Approved', date: 'Pending', completed: false },
    ],
  },
];
