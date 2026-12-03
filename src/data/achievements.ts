export interface MajorRecognition {
  id: string;
  kind: 'winner' | 'olympiad' | 'creative' | 'science';
  badge: string;
  title: string;
  organisation: string;
  date: string;
  detail: string;
}

export interface SelectedCertification {
  id: string;
  title: string;
  provider: string;
  date: string;
  note?: string;
}

export interface ArchiveCredentialItem {
  id: string;
  category: 'Competition' | 'Workshop' | 'Course' | 'Extracurricular';
  title: string;
  issuer: string;
  date: string;
  note?: string;
}

export const CERTIFICATE_ARCHIVE = {
  label: 'View Certificate Archive',
  url: 'https://drive.google.com/drive/folders/1dQUSNZ_Ej-TP9RPpKR2x2aMmwaGjZpua',
  note: 'Central Google Drive folder holding supporting certificates across competitions, internships, courses, and workshops.',
};

export const MAJOR_RECOGNITIONS: MajorRecognition[] = [
  {
    id: 'syrus-winner-2026',
    kind: 'winner',
    badge: 'Hackathon Winner',
    title: 'SYRUS Hackathon — Winner',
    organisation: 'VESIT CodeCell++ & Tinkerers · Sustainability Track',
    date: 'Oct 2026',
    detail: 'Team Intruders · 400+ registered teams',
  },
  {
    id: 'inter-ves-chess-winner',
    kind: 'winner',
    badge: 'Chess Champion · 1st Prize',
    title: 'Inter-VES Chess Competition — First Prize',
    organisation: 'Vivekanand Education Society (VES)',
    date: 'First Prize',
    detail: 'Inter-VES Chess Competition Winner',
  },
  {
    id: 'ioqm-2022-23',
    kind: 'olympiad',
    badge: 'Mathematics Olympiad',
    title: 'IOQM Qualification',
    organisation: 'HBCSE / MTA',
    date: '2022–23',
    detail: 'Indian Olympiad Qualifier in Mathematics',
  },
  {
    id: 'inmotc-2023',
    kind: 'olympiad',
    badge: 'National Olympiad Camp',
    title: 'INMOTC — HBCSE–TIFR',
    organisation: 'HBCSE–TIFR, Mumbai Region',
    date: 'Jan 2023',
    detail: 'Indian National Mathematical Olympiad Training Camp',
  },
  {
    id: 'mood-indigo-2025',
    kind: 'creative',
    badge: 'Creative Honour',
    title: 'Mood Indigo 2025 — Outstanding Artistry and Execution',
    organisation: 'IIT Bombay (55th Edition)',
    date: '2025',
    detail: 'Indigo Art Project',
  },
  {
    id: 'naset-2023',
    kind: 'science',
    badge: 'Experimental Sciences',
    title: 'NASET Experimental Skills Round',
    organisation: 'NASET',
    date: '2023',
    detail: 'Laboratory setup & experimental design round',
  },
];

export const SELECTED_CERTIFICATIONS: SelectedCertification[] = [
  {
    id: 'agnirva-space-program',
    title: 'Agnirva Space Internship Program',
    provider: 'Agnirva',
    date: 'May 2025',
    note: '8-week cohort',
  },
  {
    id: 'cs50x-harvard',
    title: 'Harvard CS50x',
    provider: 'Harvard University',
    date: '2025',
    note: 'Introduction to Computer Science',
  },
  {
    id: 'oracle-java',
    title: 'Oracle Academy Java Programming',
    provider: 'Oracle Academy',
    date: '2025–26',
    note: 'Score: 74%',
  },
  {
    id: 'nptel-courses',
    title: 'NPTEL Courses',
    provider: 'NPTEL',
    date: '2026',
    note: 'Strategies for Sustainable Design (Elite, 66%) · Responsible & Safe AI Systems (58%)',
  },
];

export const EXPANDED_ACHIEVEMENTS_AND_CERTIFICATES: ArchiveCredentialItem[] = [
  {
    id: 'dreamflow-buildathon-2025',
    category: 'Competition',
    title: 'Dreamflow Buildathon 2025 — App Launch Recognition',
    issuer: 'Dreamflow',
    date: '2025',
  },
  {
    id: 'techsprint-participation',
    category: 'Competition',
    title: 'TechSprint Hackathon 2025–26 — Participation',
    issuer: 'GDG on Campus, VESIT',
    date: '2025–26',
  },
  {
    id: 'web-dev-primer',
    category: 'Course',
    title: 'Web Development: A Primer (5 hrs)',
    issuer: 'Completed Course',
    date: 'Mar 2026',
  },
  {
    id: 'canva-essentials',
    category: 'Course',
    title: 'Canva Essentials',
    issuer: 'Canva Design School',
    date: 'Mar 2026',
    note: 'Credential ID: 5651d3',
  },
  {
    id: 'isa-ml-ai',
    category: 'Workshop',
    title: 'Foundation of Machine Learning and AI',
    issuer: 'ISA VESIT',
    date: 'Jul 2025',
  },
  {
    id: 'isa-iste-agentic-ai',
    category: 'Workshop',
    title: 'Agentic AI Workshop',
    issuer: 'ISA VESIT & ISTE VESIT',
    date: 'Aug 2025',
  },
  {
    id: 'isa-esp32',
    category: 'Workshop',
    title: 'Beginners to Advanced: ESP32',
    issuer: 'ISA VESIT',
    date: 'Jun 2025',
  },
  {
    id: 'isa-raspberry-pi',
    category: 'Workshop',
    title: 'Smart Attendance System with Raspberry Pi',
    issuer: 'ISA VESIT',
    date: 'Jul 2025',
  },
  {
    id: 'dav-sports-2022',
    category: 'Extracurricular',
    title: 'First Place — Inter-School Basketball & Throwball',
    issuer: 'D.A.V. Public School Annual Sports Meet',
    date: 'Dec 2022',
  },
  {
    id: 'drawing-intermediate-2019',
    category: 'Extracurricular',
    title: 'Maharashtra Intermediate Grade Drawing Examination',
    issuer: 'Government of Maharashtra',
    date: '2019',
  },
  {
    id: 'drawing-elementary-2018',
    category: 'Extracurricular',
    title: 'Maharashtra Elementary Grade Drawing Examination',
    issuer: 'Government of Maharashtra',
    date: '2018',
  },
  {
    id: 'taekwondo-extracurricular',
    category: 'Extracurricular',
    title: 'Taekwondo — Grading & Competition Participation',
    issuer: 'Taekwondo Examinations & Meets',
    date: 'Extracurricular',
  },
];
