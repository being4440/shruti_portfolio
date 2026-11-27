export interface AcademicAchievementEntry {
  id: string;
  badge: string;
  title: string;
  organisation: string;
  date: string;
  description: string;
}

export interface CompetitionRecognitionEntry {
  id: string;
  kind: 'winner' | 'creative' | 'participation' | 'buildathon';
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
    | 'Space & Computer Science Programmes'
    | 'Programming and Software'
    | 'Machine Learning and AI'
    | 'Artificial Intelligence and Responsible Technology'
    | 'Embedded Systems and Hardware'
    | 'Design and Creative Tools';
  kindLabel:
    | 'Programme Completion'
    | 'Formal Certification'
    | 'Completed Course'
    | 'NPTEL Course'
    | 'Completed Workshop'
    | 'Workshop Participation';
  title: string;
  provider: string;
  dateOrSession: string;
  details: string[];
  recognition?: string;
  credentialId?: string;
}

export interface AdditionalAchievementEntry {
  id: string;
  category: 'Sports' | 'Fine Arts' | 'Martial Arts';
  title: string;
  organisation: string;
  date: string;
  description: string;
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
  note: 'Central Google Drive folder holding supporting certificates and verification proof across competitions, internships, workshops, and courses. Credential IDs are noted directly on applicable entries.',
};

export const ACADEMIC_ACHIEVEMENTS: AcademicAchievementEntry[] = [
  {
    id: 'inmotc-2023',
    badge: 'National Olympiad Camp',
    title: 'INMOTC — Indian National Mathematical Olympiad Training Camp',
    organisation: 'HBCSE–TIFR, Mumbai Region',
    date: 'January 2023',
    description:
      'Attended the Indian National Mathematical Olympiad Training Camp at HBCSE–TIFR (Mumbai Region), studying proof-based mathematics, combinatorics, and number theory.',
  },
  {
    id: 'ioqm-2022-23',
    badge: 'Olympiad Qualification',
    title: 'Indian Olympiad Qualifier in Mathematics (IOQM)',
    organisation: 'HBCSE / MTA',
    date: '2022–23',
    description:
      'Qualified the Indian Olympiad Qualifier in Mathematics (IOQM) 2022–23.',
  },
  {
    id: 'naset-2023',
    badge: 'Experimental Sciences',
    title: 'NASET-2023 — Experimental Skills Round',
    organisation: 'NASET',
    date: '2023',
    description:
      'Participated in the NASET-2023 experimental skills round, planning and designing experimental setups and conducting three laboratory experiments.',
  },
];

export const COMPETITIONS_AND_RECOGNITION: CompetitionRecognitionEntry[] = [
  {
    id: 'syrus-winner-2026',
    kind: 'winner',
    featured: true,
    badge: 'Featured Competition Win',
    title: 'Winner — SYRUS Industry-Sponsored Hackathon 2026',
    subtitle:
      'Team Intruders | Sustainability Track | 9–10 October 2026 | 400+ Registered Teams',
    organisation:
      'CodeCell++ and Tinkerers of Department of Computer Engineering, VESIT, in association with VESIT–Internal Quality Assurance Cell',
    date: '9–10 October 2026',
    trackOrProject: 'Certificate Track Wording: Sustainability P.S.I.',
    description:
      'Recognised on the event certificate for Shruti Awasthi and Team Intruders as Winners in the Sustainability domain (Sustainability P.S.I.) at the SYRUS Industry-Sponsored Hackathon, an event noted on resume with 400+ registered teams.',
  },
  {
    id: 'mood-indigo-2025',
    kind: 'creative',
    badge: 'Creative Recognition',
    title: 'Mood Indigo 2025 — IIT Bombay (55th Edition)',
    subtitle: 'Indigo Art Project · Outstanding Artistry and Execution',
    organisation: 'Mood Indigo, IIT Bombay',
    date: '2025 · 55th Edition',
    description:
      'Certificate wording: "Outstanding Artistry and Execution in the Indigo Art Project at Mood Indigo 2025, IIT Bombay."',
  },
  {
    id: 'dreamflow-buildathon-2025',
    kind: 'buildathon',
    badge: 'Buildathon Launch Recognition',
    title: 'Dreamflow Buildathon 2025',
    subtitle: 'Application Launch Certificate',
    organisation: 'Dreamflow',
    date: '2025',
    description:
      'Recognised for completing and launching an application build using Dreamflow (certificate wording: "I have successfully launched my App.").',
  },
  {
    id: 'techsprint-participation',
    kind: 'participation',
    badge: 'Hackathon Participation',
    title: 'TechSprint Hackathon 2025–26',
    subtitle: 'Certificate of Participation',
    organisation: 'Google Developer Groups on Campus, VESIT',
    date: '2025–26',
    description:
      'Awarded a Certificate of Participation at TechSprint Hackathon 2025–26 organised by Google Developer Groups on Campus, VESIT.',
  },
];

export const CERTIFICATIONS_AND_LEARNING: LearningEntry[] = [
  {
    id: 'agnirva-space-program',
    group: 'Space & Computer Science Programmes',
    kindLabel: 'Programme Completion',
    title: 'The Agnirva Space Internship Program',
    provider: 'Agnirva',
    dateOrSession: 'Completed 30 May 2025',
    recognition: 'Completed 8-week programme (~80 hours · 440 steps)',
    details: [
      'Completion date: 30 May 2025',
      'Structured approximately 8-week space technology cohort involving around 80 hours and 440 steps',
    ],
  },
  {
    id: 'cs50x-harvard',
    group: 'Space & Computer Science Programmes',
    kindLabel: 'Completed Course',
    title: 'CS50x: Introduction to Computer Science',
    provider: 'Harvard University',
    dateOrSession: '2025',
    recognition: 'Completed foundational computer science coursework',
    details: [
      'Issuer: Harvard University (CS50x)',
      'Spanning C, algorithms, memory, data structures, SQL, and web systems',
    ],
  },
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
    details: [
      'Organisers: ISA VESIT and ISTE VESIT',
      'Dates: 12–14 August 2025',
    ],
  },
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
];

export const ADDITIONAL_ACHIEVEMENTS: AdditionalAchievementEntry[] = [
  {
    id: 'dav-sports-2022',
    category: 'Sports',
    title: 'First Place — Inter-School Basketball & Throwball',
    organisation: 'D.A.V. Public School Annual Sports Meet',
    date: 'December 2022',
    description:
      'Secured first place in both Basketball and Throwball at the D.A.V. Public School Annual Sports Meet.',
  },
  {
    id: 'drawing-intermediate-2019',
    category: 'Fine Arts',
    title: 'Maharashtra Intermediate Grade Drawing Examination',
    organisation: 'Government of Maharashtra',
    date: '2019',
    description:
      'Passed the Maharashtra State Intermediate Grade Drawing Examination.',
  },
  {
    id: 'drawing-elementary-2018',
    category: 'Fine Arts',
    title: 'Maharashtra Elementary Grade Drawing Examination',
    organisation: 'Government of Maharashtra',
    date: '2018',
    description:
      'Passed the Maharashtra State Elementary Grade Drawing Examination.',
  },
  {
    id: 'taekwondo-extracurricular',
    category: 'Martial Arts',
    title: 'Taekwondo — Grading & Competition Participation',
    organisation: 'Taekwondo Examinations & Meets',
    date: 'Extracurricular',
    description:
      'Selected Taekwondo belt-grading assessments and competition participation certificates retained in the certificate archive.',
  },
];

export const CERTIFICATE_IMAGES: CertificateImageItem[] = [];
