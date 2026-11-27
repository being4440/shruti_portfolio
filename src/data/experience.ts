export interface RelatedWorkProject {
  title: string;
  category: string;
  summary: string;
  fullDescription: string;
  accuracyNote?: string;
  functionality: string[];
  technologies: string[];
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
  relatedProjectHeading?: string;
  relatedProject?: RelatedWorkProject;
}

export interface AssociatedPortfolioProject {
  id: string;
  clarificationNote: string;
  title: string;
  category: string;
  summary: string;
  fullDescription: string;
  functionality: string[];
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
}

export interface ProgramEntry {
  id: string;
  title: string;
  organisation: string;
  duration: string;
  description: string;
  focusAreas: string[];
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
      'Ongoing internship working on the development and improvement of the MyTravWay travel website.',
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
    technologies: ['React', 'Vite', 'SEO & Structured Data', 'Sitemap & Search Console', 'Admin Panel Content'],
    relatedProjectHeading: 'Related Project · Travel Technology',
    relatedProject: {
      title: 'TravWay 360',
      category: 'Travel Technology / Interactive Web Development / 3D Experiences',
      summary:
        'An interactive 360-degree travel experience featuring immersive virtual exploration of destinations, panoramic viewing, and interactive hotspots.',
      fullDescription:
        'The documented prototype includes Kalsubai Summit and Alibaug Night Camping, a Three.js panorama viewer, hotspots, optional soundscapes, and a 2D fallback.',
      accuracyNote:
        'Note: The repository documents the panoramic scenery as illustrative rather than authentic field-captured destination footage.',
      functionality: [
        'Kalsubai Summit and Alibaug Night Camping prototypes',
        'Three.js 360° spherical panorama viewer with zoom and orbit controls',
        'Interactive hotspots, optional soundscapes, and 2D fallback',
      ],
      technologies: ['Three.js', 'JavaScript', 'HTML', 'CSS'],
      githubUrl: 'https://github.com/being4440/travway_360-',
      demoUrl: 'https://travway360.vercel.app/',
    },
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
      'Completed a project trainee engagement in the Information Systems Department at Hindustan Petroleum Corporation Limited. Successfully completed the project and developed AURA — a full-stack MERN-based e-commerce platform.',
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
    relatedProjectHeading: 'Linked Technical Project · Full-Stack Development / E-Commerce',
    relatedProject: {
      title: 'Aura — Full-Stack E-Commerce Platform',
      category: 'Full-Stack Development / E-Commerce',
      summary:
        'A full-stack e-commerce platform developed as a practical implementation of an online shopping system, with customer-facing functionality and an administrative dashboard.',
      fullDescription:
        'Built with a React and Redux Toolkit customer storefront paired with an Express/Node.js REST backend and MongoDB persistence, supporting shopping, wishlist, Stripe and Cash on Delivery checkout, Cloudinary media handling, and administrative management.',
      functionality: [
        'User management and CRUD operations',
        'Authentication',
        'Product catalogue',
        'Shopping cart',
        'Wishlist',
        'Checkout with Stripe and Cash on Delivery',
        'Inventory management',
        'Order management and tracking',
        'Product administration',
        'Reviews',
      ],
      technologies: [
        'React.js',
        'Redux Toolkit',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Tailwind CSS',
        'Framer Motion',
        'Stripe',
        'Cloudinary',
      ],
      githubUrl: 'https://github.com/being4440/Aura-E-COMMERCE',
      demoUrl: 'https://aura-e-commerce-vt3c.onrender.com/',
    },
  },
];

export const ASSOCIATED_WORK_PORTFOLIO: AssociatedPortfolioProject[] = [
  {
    id: 'society-repair-management',
    clarificationNote:
      'Independent software development and database management project placed alongside the MyTravWay-related work portfolio area—not developed for MyTravWay or as part of the MyTravWay internship.',
    title: 'Society Repair Management System',
    category: 'Software Development / Database Management',
    summary:
      'A residential society maintenance management application designed to organise repair requests and administrative workflows.',
    fullDescription:
      'Desktop database management application structured around separate resident and administrator workflows, backed by a MySQL relational schema to handle registration, authentication, maintenance logging, personnel allocation, and request status tracking.',
    functionality: [
      'Resident and administrator modules',
      'Repair-personnel assignment and availability tracking',
      'Request-status management across maintenance workflows',
      'Password authentication with SHA256 hashing',
    ],
    technologies: ['Python', 'Tkinter', 'MySQL', 'SHA256 Password Hashing'],
    githubUrl: 'https://github.com/being4440/Society_Repair_Management_System',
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
      'Completed 90 hours of structured object-oriented programming and core Java software design (final exam score: 74%).',
    focusAreas: ['Object-Oriented Design', 'Core Java', '90 Hours · 74% Score'],
  },
];
