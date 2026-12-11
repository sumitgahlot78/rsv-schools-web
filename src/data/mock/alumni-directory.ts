export interface DemoAlumniProfile {
  id: string;
  name: string;
  graduationYear: string;
  stream: string;
  profession: string;
  city: string;
}

export const DEMO_ALUMNI_DIRECTORY: DemoAlumniProfile[] = [
  {
    id: 'demo-1',
    name: 'Rohan Mehta (Sample Profile)',
    graduationYear: '2016',
    stream: 'Class XII — Science',
    profession: 'Software Engineer',
    city: 'Bengaluru',
  },
  {
    id: 'demo-2',
    name: 'Priya Rathore (Sample Profile)',
    graduationYear: '2018',
    stream: 'Class XII — Commerce',
    profession: 'Chartered Accountant',
    city: 'Bikaner',
  },
  {
    id: 'demo-3',
    name: 'Siddharth Joshi (Sample Profile)',
    graduationYear: '2015',
    stream: 'Class XII — Science',
    profession: 'Civil Services Aspirant',
    city: 'New Delhi',
  },
];
