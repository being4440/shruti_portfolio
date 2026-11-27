export interface WorkProjectLink {
  label: string;
  githubUrl: string;
  demoUrl?: string;
}

export interface WorkExperienceEntry {
  id: string;
  role: string;
  department?: string;
  organisation: string;
  location: string;
  duration: string;
  statusBadge: 'Ongoing' | 'Completed';
  sealCode: string;
  responsibilities: string[];
  technologies: string[];
  projectReferenceLinks?: WorkProjectLink;
}

export const WORK_EXPERIENCE: WorkExperienceEntry[] = [
  {
    id: 'mytravway-intern',
    role: 'Web Developer Intern',
    organisation: 'MyTravWay',
    location: 'Remote',
    duration: 'Nov 2026 – Present · 3-month term',
    statusBadge: 'Ongoing',
    sealCode: 'MTW · 26',
    responsibilities: [
      'Building and refining trip pages, booking flows, and responsive React interfaces.',
      'Optimising SEO metadata, structured data, sitemap, and Search Console presence.',
      'Managing trip listings, media, and content updates via the admin panel.',
    ],
    technologies: ['React', 'Vite', 'SEO & Structured Data', 'Admin Panel'],
  },
  {
    id: 'hpcl-trainee',
    role: 'Project Trainee',
    department: 'Information Systems Department',
    organisation: 'Hindustan Petroleum Corporation Limited (HPCL)',
    location: 'Mumbai',
    duration: 'Jun 2026 – Jul 2026',
    statusBadge: 'Completed',
    sealCode: 'HPCL · 26',
    responsibilities: [
      'Delivered the AURA e-commerce web application during the IS Department traineeship.',
      'Implemented role-based user CRUD, REST APIs, inventory, and order tracking.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    projectReferenceLinks: {
      label: 'AURA',
      githubUrl: 'https://github.com/being4440/Aura-E-COMMERCE',
      demoUrl: 'https://aura-e-commerce-vt3c.onrender.com/',
    },
  },
];
