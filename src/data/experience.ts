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
  statusBadge?: 'Ongoing' | 'Completed';
  description: string;
  responsibilitiesHeading: string;
  responsibilities: string[];
  technologies: string[];
  projectReferenceNote?: string;
  projectReferenceLinks?: WorkProjectLink;
}

export const WORK_EXPERIENCE: WorkExperienceEntry[] = [
  {
    id: 'mytravway-intern',
    role: 'Web Developer Intern',
    organisation: 'MyTravWay',
    location: 'Remote (with occasional in-person meetings)',
    duration: 'Started 20 November 2026 · Initial 3-month period',
    statusBadge: 'Ongoing',
    description:
      'Ongoing internship focused on developing and refining pages, flows, SEO metadata, and admin-managed content for the MyTravWay travel website.',
    responsibilitiesHeading: 'Offer Letter Responsibilities',
    responsibilities: [
      'Building and improving website pages and features using React and Vite.',
      'Working on trip pages, the booking flow, and the About page.',
      'Keeping the website mobile-friendly and accessible.',
      'Fixing bugs and improving the user experience.',
      'Working on SEO titles, meta descriptions, headings, structured data, and sitemap.',
      'Improving the Google Search Console presence.',
      'Adding and editing trips, photos, and content through the admin panel.',
      'Coordinating with the founder and project manager.',
      'Testing changes before deployment and documenting updates.',
    ],
    technologies: [
      'React',
      'Vite',
      'SEO & Structured Data',
      'Sitemap & Search Console',
      'Admin Panel Content',
    ],
    projectReferenceNote:
      'Companion prototype: TravWay 360 — detailed in the Projects section below.',
  },
  {
    id: 'hpcl-trainee',
    role: 'Project Trainee',
    department: 'Information Systems Department',
    organisation: 'Hindustan Petroleum Corporation Limited (HPCL)',
    location: 'Mumbai',
    duration: '1 June 2026 – 30 July 2026',
    statusBadge: 'Completed',
    description:
      'Completed a project trainee engagement in HPCL’s Information Systems Department, delivering AURA (a full-stack e-commerce platform detailed in Featured Projects).',
    responsibilitiesHeading: 'Certificate-Verified Project Scope',
    responsibilities: [
      'User management with CRUD operations.',
      'Admin dashboard.',
      'Product catalogue.',
      'Shopping cart.',
      'Inventory management.',
      'Order management and tracking.',
    ],
    technologies: [
      'Node.js (Backend)',
      'MongoDB (Database)',
      'Express.js (REST APIs)',
      'React.js (Frontend)',
    ],
    projectReferenceNote:
      'Primary internship deliverable: AURA — Full-Stack E-Commerce Platform (detailed in Featured Projects).',
    projectReferenceLinks: {
      label: 'AURA',
      githubUrl: 'https://github.com/being4440/Aura-E-COMMERCE',
      demoUrl: 'https://aura-e-commerce-vt3c.onrender.com/',
    },
  },
];
