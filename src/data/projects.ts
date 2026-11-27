export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  featured?: boolean;
  description: string;
  problemAddressed: string;
  contribution: string;
  stack: string[];
  /**
   * Optional path to a real project screenshot (e.g. '/assets/projects/chikitsa.png').
   * When omitted, an editorial architectural schematic plate is rendered.
   */
  screenshotUrl?: string;
  diagramType: 'bottleneck' | 'exchange' | 'repair' | 'cubesat' | 'hanoi' | 'iot';
  githubUrl: string;
  demoUrl?: string;
  docsUrl?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'chikitsa-pravah',
    index: 'Plate 01',
    title: 'Chikitsa Pravah',
    subtitle: 'Hospital Bottleneck Intelligence',
    category: 'Machine Learning · Healthcare Operations',
    featured: true,
    description:
      'A predictive classification system built using 35,040 hospital-operation records across four departments, incorporating patient arrivals, queue lengths, bed occupancy, staffing, and resource utilization.',
    problemAddressed:
      'Hospital departments experience cascading delays when triage queues, bed occupancy, and staffing constraints tighten simultaneously without early operational warning.',
    contribution:
      'Engineered the analytical pipeline and trained an XGBoost classifier achieving 0.9636 ROC-AUC and 0.7809 F1-score, evaluating precision and recall for reliable bottleneck detection.',
    stack: ['Python', 'Pandas', 'XGBoost', 'scikit-learn', 'Classification'],
    diagramType: 'bottleneck',
    githubUrl: 'https://github.com/being4440',
    demoUrl: '',
    docsUrl: '',
  },
  {
    id: 'cosmiq-orbitra',
    index: 'Plate 02',
    title: 'CosmIQ / Orbitra',
    subtitle: 'CubeSat Constellation Learning Application',
    category: 'Space Technology · Interactive Learning',
    featured: true,
    description:
      'An interactive learning application created to make CubeSat constellations, orbital planes, and satellite visibility concepts intuitive and exploratory.',
    problemAddressed:
      'Small-satellite orbital mechanics and constellation geometry are often locked behind dense textbooks rather than visual, hands-on exploration.',
    contribution:
      'Designed the conceptual structure, orbital visualization notebook, and interactive learning flows bridging space curiosity with clean web geometry.',
    stack: ['React', 'TypeScript', 'Orbital Geometry', 'Interactive SVG'],
    diagramType: 'cubesat',
    githubUrl: 'https://github.com/being4440',
    demoUrl: '',
    docsUrl: '',
  },
  {
    id: 'upcycle-connect',
    index: 'Plate 03',
    title: 'UpCycle Connect',
    subtitle: 'Hyper-local Surplus Material Exchange Platform',
    category: 'Sustainability · Backend & Relational Design',
    description:
      'A sustainability-focused platform connecting industries, laboratories, and student innovators to discover and exchange usable surplus materials locally.',
    problemAddressed:
      'Valuable industrial and laboratory offcuts frequently go to waste while nearby student builders struggle to source affordable materials.',
    contribution:
      'Designed REST API endpoints, relational database schemas, and multi-role workflows for structured listings and material discovery.',
    stack: ['FastAPI', 'PostgreSQL', 'REST APIs', 'Relational Schemas'],
    diagramType: 'exchange',
    githubUrl: 'https://github.com/being4440',
    demoUrl: '',
  },
  {
    id: 'servicetrack',
    index: 'Plate 04',
    title: 'ServiceTrack',
    subtitle: 'Society Repair Management System',
    category: 'Full-Stack Web · Civic Operations',
    description:
      'A role-based maintenance management application supporting residential repair requests, administrator assignments, and end-to-end repair status tracking.',
    problemAddressed:
      'Housing societies often track plumbing, electrical, and shared repair issues across informal chats without clear accountability or personnel scheduling.',
    contribution:
      'Implemented repair lifecycle state transitions, personnel availability constraints, authentication, and role-based access control backed by relational database operations.',
    stack: ['Python', 'Flask', 'MySQL', 'RBAC', 'Authentication'],
    diagramType: 'repair',
    githubUrl: 'https://github.com/being4440',
    demoUrl: '',
  },
  {
    id: 'tower-of-hanoi-wasm',
    index: 'Plate 05',
    title: 'Tower of Hanoi — C Backend & WebAssembly',
    subtitle: 'Systems Programming Meets Browser Execution',
    category: 'Systems · WebAssembly',
    description:
      'Implemented the Tower of Hanoi algorithm in C and compiled it to WebAssembly using Emscripten for direct browser execution, paired with a lightweight C HTTP server.',
    problemAddressed:
      'Bridging low-level compiled C logic with responsive browser visualization and reliable fallback execution.',
    contribution:
      'Built the C algorithm, Emscripten WebAssembly build, lightweight C HTTP JSON endpoint server, and interactive browser visualization with fallback logic.',
    stack: ['C', 'WebAssembly', 'Emscripten', 'HTTP Server', 'JSON'],
    diagramType: 'hanoi',
    githubUrl: 'https://github.com/being4440',
  },
  {
    id: 'bmc-iot-dustbins',
    index: 'Plate 06',
    title: 'Overflowing Community Dustbins',
    subtitle: 'BMC IoT Sustainability Prototype',
    category: 'IoT · Civic Sustainability',
    description:
      "Collaborated on an IoT prototype addressing overflowing community dustbins under Project Swechchha, alongside BMC's Solid Waste Management Department via VESIT's Community Engagement Project.",
    problemAddressed:
      'Unmonitored neighbourhood waste bins frequently overflow before collection rounds, creating hygiene and civic bottlenecks.',
    contribution:
      'Co-developed the IoT sensing concept and practical urban workflow tailored to local municipal waste collection.',
    stack: ['IoT Prototyping', 'Sensors', 'Civic Sustainability'],
    diagramType: 'iot',
    githubUrl: 'https://github.com/being4440',
  },
];
