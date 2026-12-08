export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  badge?: string;
  featured?: boolean;
  expressive?: boolean;
  description: string;
  stack: string[];
  diagramType:
    | 'bottleneck'
    | 'drought'
    | 'travway'
    | 'kaleidoscope'
    | 'prism'
    | 'hanoi'
    | 'exchange'
    | 'cubesat'
    | 'iot'
    | 'repair'
    | 'aura'
    | 'patternpress';
  githubUrl?: string;
  githubLabel?: string;
  demoUrl?: string;
  privateStatusLabel?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'chikitsa-pravah',
    index: '01',
    title: 'Chikitsa Pravah',
    subtitle: 'Predictive Hospital Flow Intelligence',
    badge: 'Applied AI / ML',
    featured: true,
    description:
      'XGBoost and SHAP platform predicting hospital departmental bottlenecks and simulating cascading resource load.',
    stack: [
      'Python',
      'XGBoost',
      'SHAP',
      'FastAPI',
      'React',
      'Tailwind CSS',
      'Recharts',
      'React Flow',
    ],
    diagramType: 'bottleneck',
    privateStatusLabel: 'Private Repository',
  },
  {
    id: 'upcycle-connect',
    index: '02',
    title: 'UpCycle Connect',
    subtitle: 'Hyperlocal Surplus Material Exchange',
    badge: 'Sustainability · Backend',
    featured: true,
    description:
      'FastAPI backend connecting industrial and laboratory surplus materials with student innovators and recyclers.',
    stack: ['FastAPI', 'Python', 'SQLite', 'SQLAlchemy', 'Pydantic'],
    diagramType: 'exchange',
    githubUrl: 'https://github.com/being4440/Arcane_2026',
    githubLabel: 'GitHub',
  },
  {
    id: 'aura-ecommerce',
    index: '03',
    title: 'AURA — Full-Stack E-Commerce Platform',
    subtitle: 'Storefront & Admin Operations Portal',
    badge: 'HPCL Internship Project',
    featured: true,
    description:
      'Full-stack MERN storefront and admin portal built during my HPCL Information Systems traineeship.',
    stack: [
      'React.js',
      'Redux Toolkit',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Stripe',
      'Cloudinary',
    ],
    diagramType: 'aura',
    githubUrl: 'https://github.com/being4440/Aura-E-COMMERCE',
    githubLabel: 'GitHub',
    demoUrl: 'https://aura-e-commerce-vt3c.onrender.com/',
  },
  {
    id: 'travway-360',
    index: '04',
    title: 'TravWay 360',
    subtitle: 'Interactive 360° Destination Explorer',
    badge: '3D Web Prototype',
    featured: true,
    description:
      'Three.js 360° travel prototype featuring interactive panoramic hotspots, soundscapes, and 2D fallback.',
    stack: ['Three.js', 'JavaScript', 'HTML', 'CSS'],
    diagramType: 'travway',
    githubUrl: 'https://github.com/being4440/travway_360-',
    githubLabel: 'GitHub',
    demoUrl: 'https://travway360.vercel.app/',
  },
  {
    id: 'drought-analysis',
    index: '05',
    title: 'Drought Analysis and Classification',
    subtitle: 'Weighted Rainfall Index & IMD Classifier',
    description:
      'Python analytics computing weighted annual rainfall indices and drought severity percentiles across IMD subdivisions.',
    stack: ['Python', 'Pandas', 'NumPy'],
    diagramType: 'drought',
    githubUrl: 'https://github.com/being4440/DROUGHT_b1',
    githubLabel: 'GitHub',
  },
  {
    id: 'eternal-kaleidoscope',
    index: '06',
    title: 'Eternal Kaleidoscope',
    subtitle: '12-Panel Interactive 3D Experience',
    expressive: true,
    description:
      'Standalone Three.js 3D kaleidoscope with 12 rotating panels, gallery mode, and music controls.',
    stack: ['Three.js', 'JavaScript', 'HTML', 'CSS'],
    diagramType: 'kaleidoscope',
    githubUrl: 'https://github.com/being4440/Eternal-Kaleidoscope',
    githubLabel: 'GitHub',
    demoUrl:
      'https://polite-beignet-0ed2da.netlify.app/eternal_kaleidoscope.html',
  },
  {
    id: 'prism-of-memories',
    index: '07',
    title: 'Prism of Memories',
    subtitle: '3D Prism & Particle Choreography',
    description:
      'Multi-stage Three.js showcase featuring a rotating hexagonal prism, shatter particles, and finale sequence.',
    stack: ['Three.js', 'JavaScript', 'HTML', 'CSS'],
    diagramType: 'prism',
    githubUrl: 'https://github.com/being4440/Prism-of-Memories',
    githubLabel: 'GitHub',
    demoUrl: 'https://precious-griffin-51e7f3.netlify.app/index_holder.html',
  },
  {
    id: 'tower-of-hanoi-wasm',
    index: '08',
    title: 'Tower of Hanoi: C and WebAssembly',
    subtitle: 'Compiled Recursion in the Browser',
    description:
      'Recursive C solver compiled to WebAssembly with Emscripten and animated step-by-step in the browser.',
    stack: ['C', 'WebAssembly', 'Emscripten', 'JavaScript'],
    diagramType: 'hanoi',
    githubUrl: 'https://github.com/being4440/new_tower_hanoi',
    githubLabel: 'GitHub',
    demoUrl: 'https://being4440.github.io/new_tower_hanoi/',
  },
  {
    id: 'smartbin-iot',
    index: '09',
    title: 'SmartBin',
    subtitle: 'IoT Community Waste Monitoring',
    description:
      'Semester IV civic IoT field project monitoring community bin fill levels for collection routing.',
    stack: ['IoT Systems', 'Route Optimization'],
    diagramType: 'iot',
    privateStatusLabel: 'Private Repository',
  },
  {
    id: 'cosmiq-orbitra',
    index: '10',
    title: 'CosmIQ / Orbitra',
    subtitle: 'CubeSat Constellation Visualiser',
    description:
      'Interactive visual companion exploring CubeSat orbital planes and satellite visibility concepts.',
    stack: ['React', 'TypeScript', 'Interactive SVG'],
    diagramType: 'cubesat',
    githubUrl: 'https://github.com/being4440',
    githubLabel: 'GitHub Profile',
  },
  {
    id: 'society-repair-management',
    index: '11',
    title: 'Society Repair Management System',
    subtitle: 'Desktop Maintenance & Database App',
    description:
      'Python Tkinter and MySQL application managing resident repair requests, staff assignment, and authentication.',
    stack: ['Python', 'Tkinter', 'MySQL'],
    diagramType: 'repair',
    githubUrl: 'https://github.com/being4440/Society_Repair_Management_System',
    githubLabel: 'GitHub',
  },
  {
    id: 'pattern-press',
    index: '12',
    title: 'PatternPress',
    subtitle: 'Printable Paper & Vector Pattern Studio',
    description:
      'Client-side studio for designing millimetre-exact origami and craft paper—tile uploaded art or generate custom-colour vector A4 sheets and export to SVG, PDF, or PNG.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'SVG', 'jsPDF'],
    diagramType: 'patternpress',
    githubUrl: 'https://github.com/being4440/PATTERN-PRESS',
    githubLabel: 'GitHub',
    demoUrl: 'https://patternpressshruti.vercel.app/',
  },
];
