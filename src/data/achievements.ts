export interface HackathonRecognitionEntry {
  id: string;
  kind: 'winner' | 'creative' | 'olympiad' | 'academic' | 'participation';
  badge: string;
  title: string;
  subtitle?: string;
  organisation: string;
  date: string;
  trackOrProject?: string;
  description: string;
  featured?: boolean;
}

export interface LearningEntry {
  id: string;
  group:
    | 'Machine Learning and AI'
    | 'Embedded Systems and Hardware'
    | 'Programming and Software'
    | 'Artificial Intelligence and Responsible Technology'
    | 'Design and Creative Tools'
    | 'Buildathon';
  kindLabel:
    | 'Completed Workshop'
    | 'Workshop Participation'
    | 'Formal Certification'
    | 'Completed Course'
    | 'NPTEL Course'
    | 'Buildathon Achievement';
  title: string;
  provider: string;
  dateOrSession: string;
  details: string[];
  recognition?: string;
  credentialId?: string;
}

export interface CertificateImageItem {
  id: string;
  title: string;
  issuer: string;
  src: string;
  alt: string;
}

export const CERTIFICATE_ARCHIVE = {
  label: 'View Certificate Archive',
  url: 'https://drive.google.com/drive/folders/1dQUSNZ_Ej-TP9RPpKR2x2aMmwaGjZpua',
  note: 'Central Google Drive folder holding supporting certificates and proof across hackathons, internships, workshops, and courses. Individual credential IDs are listed directly on their respective entries.',
};

export const HACKATHONS_AND_RECOGNITION: HackathonRecognitionEntry[] = [
  {
    id: 'syrus-winner-2026',
    kind: 'winner',
    featured: true,
    badge: 'Featured Competition Win',
    title: 'Winner — SYRUS Industry-Sponsored Hackathon 2026',
    subtitle: 'Team Intruders | Sustainability Track | 9–10 October 2026',
    organisation:
      'CodeCell++ and Tinkerers of Department of Computer Engineering, VESIT, in association with VESIT–Internal Quality Assurance Cell',
    date: '9–10 October 2026',
    trackOrProject: 'Certificate Track Wording: Sustainability P.S.I.',
    description:
      'Recognised on the event certificate for Shruti Awasthi and Team Intruders as Winners in the Sustainability domain (Sustainability P.S.I.) at the SYRUS Industry-Sponsored Hackathon.',
  },
  {
    id: 'mood-indigo-2025',
    kind: 'creative',
    badge: 'Creative Achievement',
    title: 'Mood Indigo 2025 — IIT Bombay (55th Edition)',
    subtitle: 'Indigo Art Project · Outstanding Artistry and Execution',
    organisation: 'Mood Indigo, IIT Bombay',
    date: '2025 · 55th Edition',
    description:
      'Certificate wording: "Outstanding Artistry and Execution in the Indigo Art Project at Mood Indigo 2025, IIT Bombay."',
  },
  {
    id: 'inmotc-2023',
    kind: 'olympiad',
    badge: 'Olympiad Training Camp',
    title: 'INMOTC — Indian National Mathematical Olympiad Training Camp',
    organisation: 'HBCSE–TIFR',
    date: '2023',
    description:
      'Selected for the Indian National Mathematical Olympiad Training Camp at HBCSE–TIFR, studying proof-based mathematics, combinatorics, and number theory.',
  },
  {
    id: 'ioqm-2022',
    kind: 'olympiad',
    badge: 'Olympiad Qualification',
    title: 'IOQM Qualifier',
    organisation: 'Indian Olympiad Qualifier in Mathematics',
    date: '2022',
    description:
      'Qualified the Indian Olympiad Qualifier in Mathematics through analytical problem solving.',
  },
  {
    id: 'academic-cgpi',
    kind: 'academic',
    badge: 'Academic Record',
    title: '9.43 CGPI through Semester IV',
    organisation: 'VESIT, University of Mumbai · B.Tech Information Technology',
    date: '2024–2028',
    description:
      'Maintained a 9.43 CGPI in B.Tech IT alongside 92.2% in Class XII (CBSE, 2024) and 96.6% in Class X (CBSE, 2022) at D.A.V. Public School, Nerul.',
  },
  {
    id: 'techsprint-participation',
    kind: 'participation',
    badge: 'Hackathon Participation',
    title: 'TechSprint Hackathon 2025–26',
    subtitle: 'Certificate of Participation',
    organisation: 'Google Developer Group on Campus, VESIT',
    date: '2025–26',
    description:
      'Awarded a Certificate of Participation at TechSprint Hackathon 2025–26 organised by Google Developer Group on Campus, VESIT.',
  },
];

export const CERTIFICATIONS_AND_LEARNING: LearningEntry[] = [
  // Machine Learning and AI (Workshops)
  {
    id: 'isa-ml-ai',
    group: 'Machine Learning and AI',
    kindLabel: 'Completed Workshop',
    title: 'Foundation of Machine Learning and AI',
    provider: 'ISA VESIT',
    dateOrSession: '7–9 July 2025',
    recognition: 'Successfully completed workshop',
    details: ['Organiser: ISA VESIT', 'Dates: 7–9 July 2025'],
  },
  {
    id: 'isa-iste-agentic-ai',
    group: 'Machine Learning and AI',
    kindLabel: 'Workshop Participation',
    title: 'Agentic AI',
    provider: 'ISA VESIT and ISTE VESIT',
    dateOrSession: '12–14 August 2025',
    recognition: 'Certificate of Participation',
    details: ['Organisers: ISA VESIT and ISTE VESIT', 'Dates: 12–14 August 2025'],
  },

  // Embedded Systems and Hardware (Workshops)
  {
    id: 'isa-esp32',
    group: 'Embedded Systems and Hardware',
    kindLabel: 'Completed Workshop',
    title: 'Beginners to Advanced: ESP32',
    provider: 'ISA VESIT',
    dateOrSession: '16–18 June 2025',
    recognition: 'Successfully completed workshop',
    details: ['Organiser: ISA VESIT', 'Dates: 16–18 June 2025'],
  },
  {
    id: 'isa-raspberry-pi',
    group: 'Embedded Systems and Hardware',
    kindLabel: 'Completed Workshop',
    title: 'Smart Attendance System with Raspberry Pi',
    provider: 'ISA VESIT',
    dateOrSession: '10–11 July 2025',
    recognition: 'Successfully completed workshop',
    details: ['Organiser: ISA VESIT', 'Dates: 10–11 July 2025'],
  },

  // Programming and Software
  {
    id: 'oracle-java',
    group: 'Programming and Software',
    kindLabel: 'Formal Certification',
    title: 'Oracle Academy — Java Programming',
    provider: 'Oracle Academy',
    dateOrSession: 'Academic Year 2025–26',
    recognition: 'Final exam score: 74%',
    details: [
      'Issuer: Oracle Academy',
      'Programme duration: 90 hours',
      'Final exam score: 74%',
    ],
  },
  {
    id: 'web-dev-primer',
    group: 'Programming and Software',
    kindLabel: 'Completed Course',
    title: 'Web Development: A Primer',
    provider: 'Completed Course',
    dateOrSession: '23 March 2026',
    recognition: 'Completed course',
    details: ['Completion date: 23 March 2026', 'Duration: 5 hours'],
  },

  // Artificial Intelligence and Responsible Technology (NPTEL)
  {
    id: 'nptel-responsible-ai',
    group: 'Artificial Intelligence and Responsible Technology',
    kindLabel: 'NPTEL Course',
    title: 'Responsible & Safe AI Systems',
    provider: 'NPTEL',
    dateOrSession: 'July–October 2026',
    recognition: 'Score: 58%',
    details: ['Provider: NPTEL', 'Score: 58%', 'Recommended credits: 4'],
  },
  {
    id: 'nptel-sustainable-design',
    group: 'Artificial Intelligence and Responsible Technology',
    kindLabel: 'NPTEL Course',
    title: 'Strategies for Sustainable Design',
    provider: 'NPTEL',
    dateOrSession: 'January–April 2026',
    recognition: 'Elite · Score: 66%',
    details: [
      'Provider: NPTEL',
      'Recognition: Elite',
      'Score: 66%',
      'Recommended credits: 4',
    ],
  },

  // Design and Creative Tools
  {
    id: 'canva-essentials',
    group: 'Design and Creative Tools',
    kindLabel: 'Formal Certification',
    title: 'Canva Essentials',
    provider: 'Canva Design School',
    dateOrSession: '14 March 2026',
    recognition: 'Issued 14 March 2026',
    credentialId: '5651d3',
    details: [
      'Provider: Canva Design School',
      'Issue date: 14 March 2026',
      'Course duration: 1 hour',
    ],
  },

  // Buildathon
  {
    id: 'dreamflow-buildathon-2025',
    group: 'Buildathon',
    kindLabel: 'Buildathon Achievement',
    title: 'Dreamflow Buildathon 2025',
    provider: 'Dreamflow',
    dateOrSession: '2025',
    recognition: 'Buildathon / Application Launch Achievement',
    details: [
      'Platform: Dreamflow',
      'Certificate wording: "I have successfully launched my App."',
    ],
  },
];

/**
 * Add verified local certificate image paths here (e.g. '/assets/certificates/syrus.jpg')
 * to display them in an aspect-ratio-preserving expandable gallery without recreating certificates.
 */
export const CERTIFICATE_IMAGES: CertificateImageItem[] = [];
