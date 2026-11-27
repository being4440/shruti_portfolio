export interface WorkExperienceEntry {
  id: string;
  role: string;
  organisation: string;
  location: string;
  duration: string;
  projectTitle?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  outcomes: string[];
  relatedMediaLabel?: string;
  relatedMediaUrl?: string;
}

export interface ProgramEntry {
  id: string;
  title: string;
  organisation: string;
  duration: string;
  description: string;
  focusAreas: string[];
}

export interface LeadershipEntry {
  id: string;
  role: string;
  context: string;
  duration: string;
  description: string;
  isPlaceholder?: boolean;
}

export const WORK_EXPERIENCE: WorkExperienceEntry[] = [
  {
    id: 'hpcl-trainee',
    role: 'Project Trainee – Information Systems Department',
    organisation: 'Hindustan Petroleum Corporation Limited (HPCL)',
    location: 'Mumbai',
    duration: 'Jun–Jul 2026 · Approx. 2 months',
    projectTitle: 'AURA — Full-Stack E-Commerce Platform',
    description:
      'Completed an industrial project traineeship within the Information Systems Department, designing and developing AURA, a full-stack MERN e-commerce platform.',
    responsibilities: [
      'Developed user management, an administrative dashboard, and a structured product catalogue.',
      'Built shopping cart workflows, inventory management, and end-to-end order tracking.',
      'Implemented application functionality across frontend, backend APIs, and database persistence.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    outcomes: [
      'Delivered an end-to-end full-stack MERN platform covering both customer storefront and admin inventory workflows.',
    ],
    relatedMediaLabel: 'AURA Architecture & Project Notes (add photo/doc link)',
    relatedMediaUrl: '',
  },
];

export const PROGRAMS_DEVELOPMENT: ProgramEntry[] = [
  {
    id: 'agnirva-space',
    title: 'Agnirva Space Internship Program',
    organisation: 'Agnirva',
    duration: 'Structured Space Exploration Program',
    description:
      'Explored aerospace systems, satellite engineering fundamentals, orbital geometry, and space technology research themes through structured assignments and mission study.',
    focusAreas: [
      'Satellite Subsystems',
      'Orbital Mechanics Foundations',
      'Space Technology Exploration',
    ],
  },
  {
    id: 'cs50x',
    title: 'CS50x: Introduction to Computer Science',
    organisation: 'Harvard University',
    duration: '2025',
    description:
      'Completed foundational coursework spanning C, algorithms, memory, data structures, SQL, and web systems.',
    focusAreas: ['Algorithms & C', 'Data Structures', 'SQL & Web Fundamentals'],
  },
  {
    id: 'oracle-java',
    title: 'Java Programming (90 Hours)',
    organisation: 'Oracle Academy',
    duration: '2025–26',
    description:
      'Completed 90 hours of structured object-oriented programming and core Java software design.',
    focusAreas: ['Object-Oriented Design', 'Core Java', 'Problem Solving'],
  },
];

export const LEADERSHIP_ACTIVITIES: LeadershipEntry[] = [
  {
    id: 'swechchha-cep',
    role: 'Community Engagement Collaborator — Project Swechchha',
    context:
      "VESIT Community Engagement Project with BMC's Solid Waste Management Department",
    duration: 'Academic Term',
    description:
      'Collaborated on a civic IoT prototype addressing overflowing community dustbins, connecting engineering coursework with Mumbai civic waste-management needs.',
  },
  {
    id: 'syrus-lead',
    role: 'Hackathon Team Collaborator — SYRUS Sustainability Track',
    context: 'SYRUS Hackathon (400+ registered teams)',
    duration: '2025',
    description:
      'Co-designed and pitched a sustainability-focused engineering solution under tight sprint constraints, winning the sustainability domain.',
  },
  {
    id: 'council-placeholder',
    role: 'College Council / Event Organisation / Speaking',
    context: 'Editable Leadership Entry',
    duration: 'Add Term',
    description:
      'Space reserved in src/data/experience.ts for college council roles, technical event organisation, or speaking engagements.',
    isPlaceholder: true,
  },
];
