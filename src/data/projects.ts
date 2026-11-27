export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  developed?: string;
  category: string;
  featured?: boolean;
  expressive?: boolean;
  description: string;
  fullDescription: string;
  problemAddressed: string;
  contribution: string;
  evidenceNote?: string;
  accuracyNote?: string;
  documentedFeatures?: string[];
  stack: string[];
  classificationLabel?: string;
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
    | 'aura';
  githubUrl?: string;
  githubLabel?: string;
  demoUrl?: string;
  videoUrl?: string;
  privateStatusLabel?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'chikitsa-pravah',
    index: 'Plate 01',
    title: 'Chikitsa Pravah',
    subtitle: 'Predictive Hospital Flow & Bottleneck Intelligence',
    developed: '2026 · Team Intruders',
    category: 'Applied AI / ML · Healthcare Operations',
    featured: true,
    description:
      'An AI-assisted hospital operations platform designed to predict departmental bottlenecks before they escalate by analysing patient arrivals, queue lengths, bed occupancy, staffing, equipment availability, and resource utilisation.',
    fullDescription:
      'Combines XGBoost-based bottleneck prediction with SHAP explainability and digital-twin-style simulations to explore how changes in patient load and resource availability affect hospital operations, alongside departmental monitoring, cascading bottleneck visualisation, and preventive alert concepts.',
    problemAddressed:
      'Hospital departments experience compounding delays when arrival surges, queue lengths, bed occupancy, staffing, and equipment constraints tighten simultaneously without early operational insight.',
    contribution:
      'Engineered the predictive classification workflow with XGBoost and SHAP explainability, paired with FastAPI endpoints and an interactive React operational monitoring and simulation interface.',
    evidenceNote:
      'Model evaluation results (synthetic dataset of 35,040 records across four departments): ROC-AUC 0.9636 · F1-score 0.7809 — presented as model evaluation metrics rather than real-world hospital deployment outcomes.',
    documentedFeatures: [
      'Predict hospital bottleneck probability using an XGBoost classifier',
      'Explain model predictions using SHAP',
      'Monitor operational conditions across hospital departments',
      'Simulate changes in patient arrivals and staffing',
      'Visualise cascading effects and potential resource constraints',
      'Support early alerts and preventive decision-making',
    ],
    stack: [
      'Python',
      'Pandas',
      'XGBoost',
      'SHAP',
      'FastAPI',
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'React Flow',
    ],
    diagramType: 'bottleneck',
    privateStatusLabel: 'Private Repository · Not Publicly Deployed',
  },
  {
    id: 'upcycle-connect',
    index: 'Plate 02',
    title: 'UpCycle Connect',
    subtitle: 'Hyperlocal Surplus Material Exchange Concept',
    category: 'Sustainability / Full-Stack Development / Hackathon Project',
    featured: true,
    description:
      'A sustainability-focused hyperlocal surplus material exchange platform concept designed to connect industries and academic laboratories with students, innovators, and recycling startups to encourage material reuse.',
    fullDescription:
      'Explores how industrial and laboratory surplus materials can be redirected toward productive reuse through a digital exchange platform. The repository implements core FastAPI backend routers and SQLite persistence while outlining the broader marketplace workflow as planned hackathon scope.',
    problemAddressed:
      'Reusable industrial and laboratory offcuts are frequently discarded while nearby student innovators and recycling teams struggle to source affordable materials.',
    contribution:
      'Implemented the FastAPI backend structure, SQLAlchemy database models, Pydantic validation, and core API route modules (auth, materials, interactions, map, admin, feedback, reports, analytics).',
    accuracyNote:
      'Implementation note: The README distinguishes implemented FastAPI/SQLite backend functionality from broader planned marketplace features, which are not presented as completed production workflows.',
    documentedFeatures: [
      'Implemented FastAPI routers for auth, materials, interactions, map, admin, feedback, reports, and analytics',
      'SQLite database persistence via SQLAlchemy ORM models and Pydantic schemas',
      'Hackathon system concept and architecture distinguishing implemented backend from planned full-app scope',
    ],
    stack: ['FastAPI', 'Python', 'SQLite', 'SQLAlchemy', 'Pydantic'],
    diagramType: 'exchange',
    githubUrl: 'https://github.com/being4440/Arcane_2026',
    githubLabel: 'GitHub',
    videoUrl:
      'https://drive.google.com/file/d/1mD7OcFXznwgcqhHbgleags09Acj5H7CC/view?usp=drivesdk',
  },
  {
    id: 'aura-ecommerce',
    index: 'Plate 03',
    title: 'AURA — Full-Stack E-Commerce Platform',
    subtitle: 'Customer Storefront & Administrative Operations System',
    developed: 'Developed during HPCL Project Traineeship (Jun–Jul 2026)',
    category: 'Full-Stack Development / E-Commerce · HPCL Internship Project',
    featured: true,
    description:
      'A full-stack MERN e-commerce platform developed during the Information Systems traineeship at Hindustan Petroleum Corporation Limited (HPCL), uniting a customer shopping experience with an administrative management portal.',
    fullDescription:
      'Built with a React and Redux Toolkit customer storefront paired with an Express/Node.js REST backend and MongoDB persistence, supporting authentication, catalogue browsing, cart and wishlist workflows, Stripe and Cash on Delivery checkout, Cloudinary media handling, and administrative inventory/order tracking.',
    problemAddressed:
      'Coordinating customer ordering workflows, catalogue updates, payment options, and administrative inventory visibility inside one cohesive web application.',
    contribution:
      'Architected and implemented the full-stack customer and admin modules across React.js, Redux Toolkit, Express.js, Node.js, and MongoDB.',
    documentedFeatures: [
      'Authentication and role-aware user management with CRUD operations',
      'Product catalogue, reviews, shopping cart, and wishlist workflows',
      'Checkout supporting Stripe integration and Cash on Delivery',
      'Admin dashboard for product administration, inventory, and order tracking',
    ],
    stack: [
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
    diagramType: 'aura',
    githubUrl: 'https://github.com/being4440/Aura-E-COMMERCE',
    githubLabel: 'GitHub',
    demoUrl: 'https://aura-e-commerce-vt3c.onrender.com/',
  },
  {
    id: 'drought-analysis',
    index: 'Plate 04',
    title: 'Drought Analysis and Classification',
    subtitle: 'Weighted Rainfall Index & IMD Severity Classifier',
    category: 'Data Science / Environmental Analytics',
    description:
      'A Python-based drought analysis project that uses historical rainfall data to calculate weighted annual rainfall indices and classify drought severity across IMD subdivisions.',
    fullDescription:
      'Processes historical regional rainfall datasets across Indian Meteorological Department (IMD) subdivisions, imputing missing user-supplied months with historical regional averages before calculating a weighted annual rainfall index and classifying drought conditions.',
    problemAddressed:
      'Evaluating regional drought severity consistently requires weighting seasonal rainfall distribution against each subdivision’s historical distribution rather than relying on unweighted annual totals.',
    contribution:
      'Implemented monthly rainfall weighting, historical quantile thresholds (20th, 40th, and 60th percentiles), and dryness percentile calculation to classify Extreme, Moderate, Mild, and No Drought states.',
    documentedFeatures: [
      'Monthly rainfall weights computed from regional historical mean proportions (JAN–DEC)',
      'Weighted annual rainfall index calculation with historical-mean fallback for partial-year input',
      'Quantile thresholds separating Extreme, Moderate, Mild, and No Drought classifications',
      'Empirical dryness percentile computation across historical subdivision records',
    ],
    stack: ['Python', 'Pandas', 'NumPy'],
    diagramType: 'drought',
    githubUrl: 'https://github.com/being4440/DROUGHT_b1',
    githubLabel: 'GitHub',
  },
  {
    id: 'travway-360',
    index: 'Plate 05',
    title: 'TravWay 360',
    subtitle: 'Interactive 360° Destination Exploration Prototype',
    category: 'Travel Technology / Interactive Web Development / 3D Experiences',
    description:
      'An interactive 360-degree travel experience featuring immersive virtual exploration of destinations, panoramic viewing, and interactive hotspots.',
    fullDescription:
      'Prototype for Kalsubai Summit and Alibaug Night Camping featuring an interactive Three.js spherical panorama viewer, spatial hotspots, optional procedural soundscapes, and a 2D panoramic fallback when WebGL is unavailable.',
    problemAddressed:
      'Allowing travelers to explore destination atmosphere and viewpoints interactively before planning or reading trip itineraries.',
    contribution:
      'Built the Three.js panorama viewer, destination theme configurations, interactive hotspot beacons, optional Web Audio soundscapes, and 2D fallback controls.',
    accuracyNote:
      'Accuracy note: The repository documents the panoramic scenery as illustrative rather than authentic field-captured destination footage.',
    documentedFeatures: [
      'Two documented destination prototypes: Kalsubai Summit and Alibaug Night Camping',
      'Three.js inverted spherical panorama viewer with OrbitControls and zoom controls',
      'Interactive 3D-projected hotspots, optional Web Audio soundscapes, and 2D fallback',
    ],
    stack: ['Three.js', 'JavaScript', 'HTML', 'CSS'],
    diagramType: 'travway',
    githubUrl: 'https://github.com/being4440/travway_360-',
    githubLabel: 'GitHub',
    demoUrl: 'https://travway360.vercel.app/',
  },
  {
    id: 'eternal-kaleidoscope',
    index: 'Plate 06',
    title: 'Eternal Kaleidoscope',
    subtitle: '12-Panel Interactive 3D Visual Experience',
    category: 'Creative Coding / Interactive 3D Web Development',
    expressive: true,
    description:
      'An interactive 3D kaleidoscope experience built for creative visual exploration with 12 rotating panels, hover effects, an expandable gallery, and background music controls.',
    fullDescription:
      'Built as a self-contained browser artwork combining 12 rotating warm-toned 3D panels, hover illumination that brings panels forward, a full-screen close-up viewer, an expandable 12-card gallery mode, and background audio playback controls.',
    problemAddressed:
      'Exploring expressive 3D symmetry and sensory storytelling directly in the browser without external build tooling.',
    contribution:
      'Designed and coded the rotating 12-panel Three.js kaleidoscope, interactive hover/focus states, gallery toggle, and audio controls inside a single standalone experience.',
    documentedFeatures: [
      '12 rotating 3D kaleidoscope panels with interactive hover highlight',
      'Click-to-inspect close-up view and pause/resume rotation controls',
      'Expandable 12-card Gallery mode and background music controls',
    ],
    stack: ['Three.js', 'HTML', 'CSS', 'JavaScript'],
    diagramType: 'kaleidoscope',
    githubUrl: 'https://github.com/being4440/Eternal-Kaleidoscope',
    githubLabel: 'GitHub',
    demoUrl:
      'https://polite-beignet-0ed2da.netlify.app/eternal_kaleidoscope.html',
  },
  {
    id: 'prism-of-memories',
    index: 'Plate 07',
    title: 'Prism of Memories',
    subtitle: 'Cinematic 3D Prism, Shatter & Particle Finale',
    category: 'Creative Development / 3D Animation / Interactive Experiences',
    description:
      'An interactive cinematic 3D experience featuring a rotating prism, shatter animation, particle effects, a photo-heart formation sequence, and a video finale.',
    fullDescription:
      'Guides visitors through a multi-stage 3D sequence: an entrance splash screen, a rotating hexagonal prism with glowing gold edges, a click-triggered shatter burst with drifting particles, a photo-heart formation sequence, and a full-screen video finale.',
    problemAddressed:
      'Sequencing multi-phase 3D animations and particle choreography into a cohesive interactive celebration piece in the browser.',
    contribution:
      'Implemented the Three.js prism geometry, shatter fragment physics, particle emission, timed formation sequence, and video finale transitions.',
    accuracyNote:
      'Accuracy note: The deployed index_holder.html version is documented as a placeholder-media version; images, audio, and video shown there are placeholders rather than original personal media.',
    documentedFeatures: [
      'Rotating hexagonal Three.js prism with interactive hover illumination',
      'Click-triggered shatter animation with drifting particle aura',
      'Photo-heart formation sequence leading into a video finale view',
    ],
    stack: ['Three.js', 'HTML', 'CSS', 'JavaScript'],
    diagramType: 'prism',
    githubUrl: 'https://github.com/being4440/Prism-of-Memories',
    githubLabel: 'GitHub',
    demoUrl: 'https://precious-griffin-51e7f3.netlify.app/index_holder.html',
  },
  {
    id: 'tower-of-hanoi-wasm',
    index: 'Plate 08',
    title: 'Tower of Hanoi: C and WebAssembly',
    subtitle: 'Recursive Algorithm & Interactive Browser Execution',
    category: 'Algorithms / Systems Programming / WebAssembly',
    description:
      'An interactive browser-based Tower of Hanoi visualisation demonstrating the classic recursive problem through a C implementation and WebAssembly-based execution.',
    fullDescription:
      'Implements the recursive Tower of Hanoi algorithm in C (hanoi.c) compiled to WebAssembly (hanoi.js and hanoi.wasm) via Emscripten for browser execution, paired with an interactive HTML, CSS, and JavaScript animation interface and a precomputed moves.json fallback.',
    problemAddressed:
      'Bridging low-level compiled C recursion with an accessible, visual browser interface that illustrates disk state transitions step by step.',
    contribution:
      'Developed the C recursive solver, compiled WebAssembly runtime exports via Emscripten, and integrated browser disk animations with fallback move loading.',
    documentedFeatures: [
      'Recursive C solver exporting move count and disk-to-peg transitions',
      'Emscripten WebAssembly build (hanoi.js / hanoi.wasm) running in the browser',
      'Interactive disk count selection and visual peg-to-peg animation in HTML/CSS/JS',
      'Fallback JSON moves support when WebAssembly is unavailable',
    ],
    stack: ['C', 'WebAssembly', 'Emscripten', 'HTML', 'CSS', 'JavaScript'],
    diagramType: 'hanoi',
    githubUrl: 'https://github.com/being4440/new_tower_hanoi',
    githubLabel: 'GitHub',
    demoUrl: 'https://being4440.github.io/new_tower_hanoi/',
  },
  {
    id: 'smartbin-iot',
    index: 'Plate 09',
    title: 'SmartBin',
    subtitle:
      'IoT-Based Smart Community Dustbin Monitoring & Route Optimization System',
    developed: '2025–26 · Semester IV Field Project · VESIT',
    category: 'IoT · Civic Sustainability',
    description:
      'A community-focused IoT waste-management project developed as a Semester IV field project at VESIT to monitor community dustbin levels and support collection route optimization.',
    fullDescription:
      "Developed as a Semester IV Community Engagement / Field Project at VESIT (Project Swechchha, alongside BMC's Solid Waste Management Department) addressing overflowing community dustbins through IoT fill-level monitoring and collection route optimization concepts.",
    problemAddressed:
      'Unmonitored community waste bins frequently overflow ahead of scheduled municipal rounds, creating local sanitation bottlenecks and inefficient collection routes.',
    contribution:
      'Co-developed the IoT smart dustbin monitoring concept and municipal waste-collection route optimization workflow tailored to community needs.',
    stack: [
      'IoT Systems',
      'Dustbin Fill-Level Monitoring',
      'Route Optimization',
      'Civic Sustainability',
    ],
    diagramType: 'iot',
    privateStatusLabel: 'Private Repository · Not Publicly Deployed',
  },
  {
    id: 'cosmiq-orbitra',
    index: 'Plate 10',
    title: 'CosmIQ / Orbitra',
    subtitle: 'CubeSat Constellation Learning Application',
    category: 'Space Technology · Interactive Learning',
    description:
      'An interactive learning application created to make CubeSat constellations, orbital planes, and satellite visibility concepts intuitive and exploratory.',
    fullDescription:
      'Structured as a visual learning companion introducing small-satellite orbital mechanics, constellation planes, and visibility concepts through clean interactive diagrams.',
    problemAddressed:
      'Small-satellite orbital mechanics and constellation geometry are often locked behind dense textbooks rather than visual, hands-on exploration.',
    contribution:
      'Designed the conceptual structure, orbital visualization notebook, and interactive learning flows bridging space curiosity with clean web geometry.',
    stack: ['React', 'TypeScript', 'Orbital Geometry', 'Interactive SVG'],
    diagramType: 'cubesat',
    githubUrl: 'https://github.com/being4440',
    githubLabel: 'GitHub Profile',
  },
  {
    id: 'society-repair-management',
    index: 'Plate 11',
    title: 'Society Repair Management System',
    subtitle: 'Residential Maintenance & Administrative Workflow Application',
    category: 'PERSONAL PROJECT · SOFTWARE DEVELOPMENT & DATABASE MANAGEMENT',
    classificationLabel: 'Independent Personal Project',
    description:
      'An independent personal learning project developed to explore how software can simplify residential society maintenance operations. The application provides a structured way to manage repair requests and organise administrative workflows.',
    fullDescription:
      'Desktop database management application structured around separate resident and administrator workflows, backed by a MySQL relational schema to handle registration, authentication, maintenance logging, personnel allocation, and request status tracking.',
    problemAddressed:
      'Coordinating resident repair submissions, personnel availability, and administrative status updates systematically through a unified relational database application.',
    contribution:
      'Developed the Python and Tkinter desktop interface alongside the MySQL relational schema, role-separated modules, and SHA-256 password authentication.',
    documentedFeatures: [
      'Resident and administrator modules',
      'Repair-personnel assignment and availability tracking',
      'Request-status management across maintenance workflows',
      'Password authentication with SHA-256 hashing',
    ],
    stack: ['Python', 'Tkinter', 'MySQL', 'SHA-256 Password Hashing'],
    diagramType: 'repair',
    githubUrl: 'https://github.com/being4440/Society_Repair_Management_System',
    githubLabel: 'GitHub',
  },
];
