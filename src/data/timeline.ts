export type TimelineDiscipline =
  | 'All'
  | 'Mathematics'
  | 'Technology'
  | 'Space'
  | 'Art & Creative';

export interface GrowthChapter {
  id: string;
  era: string;
  chapterNumber: string;
  phaseTitle: string;
  headline: string;
  disciplines: Exclude<TimelineDiscipline, 'All'>[];
  surface: 'card-ivory' | 'card-lavender' | 'card-blush';
  reflection: string;
  turningPoint: string;
  anchors: string[];
  motif: 'art' | 'math' | 'foundations' | 'space' | 'ai-civic' | 'synthesis';
}

export const MAKING_OF_ME_META = {
  kicker: '02b · Personal Growth Timeline',
  title: 'The Making of Me',
  annotation: 'how curiosity evolved across disciplines',
  lead: 'Mathematics introduced structured thinking. Technology gave ways to build. Space exploration expanded curiosity. Art and creative work gave another way to observe the world.',
};

export const TIMELINE_DISCIPLINES: TimelineDiscipline[] = [
  'All',
  'Mathematics',
  'Technology',
  'Space',
  'Art & Creative',
];

export const MAKING_OF_ME_CHAPTERS: GrowthChapter[] = [
  {
    id: '2018-observation',
    era: '2018 – 2019',
    chapterNumber: '01',
    phaseTitle: 'Visual Observation & Form',
    headline: 'Learning to notice structure, proportion, and quiet detail',
    disciplines: ['Art & Creative'],
    surface: 'card-blush',
    reflection:
      'Long before writing code, structured drawing practice—through the Maharashtra Elementary and Intermediate Grade Drawing Examinations—trained patience with proportion, shading, and geometry. Watching flat surfaces acquire depth later carried directly into origami study and interface craft.',
    turningPoint:
      'Drawing taught how attention to light, line weight, and balance turns raw ideas into something legible.',
    anchors: [
      'Elementary & Intermediate Grade Drawing',
      'Early spatial & origami observation',
    ],
    motif: 'art',
  },
  {
    id: '2022-mathematics',
    era: '2022 – 2023',
    chapterNumber: '02',
    phaseTitle: 'Mathematical Rigour & Experimental Inquiry',
    headline: 'From school competition to proof-based reasoning',
    disciplines: ['Mathematics', 'Art & Creative'],
    surface: 'card-lavender',
    reflection:
      'Qualifying IOQM and attending the HBCSE–TIFR Indian National Mathematical Olympiad Training Camp shifted how I approached unfamiliar problems—valuing clarity of proof over memorised shortcuts. Designing experimental setups for NASET-2023 and competing on school basketball and throwball courts reinforced calm focus under constraints.',
    turningPoint:
      'Structured mathematical thinking became the lens I still bring to algorithms, modelling, and strategy.',
    anchors: [
      'IOQM & INMOTC (HBCSE–TIFR)',
      'NASET-2023 experimental round · Team sports',
    ],
    motif: 'math',
  },
  {
    id: '2024-foundations',
    era: '2024',
    chapterNumber: '03',
    phaseTitle: 'Engineering Foundations & First Systems',
    headline: 'Turning abstract logic into software people can use',
    disciplines: ['Technology', 'Mathematics'],
    surface: 'card-ivory',
    reflection:
      'Entering B.Tech Information Technology at VESIT connected mathematical reasoning with systems thinking. Building early full-featured personal tools—such as desktop database workflows and compiled C recursive visualisations in WebAssembly—made abstract logic tangible and testable.',
    turningPoint:
      'Discovering that software architecture is another form of structured, creative composition.',
    anchors: [
      'B.Tech IT entry at VESIT',
      'Relational databases, C & WebAssembly builds',
    ],
    motif: 'foundations',
  },
  {
    id: '2025-horizons',
    era: '2025',
    chapterNumber: '04',
    phaseTitle: 'Space Exploration & Interactive 3D Craft',
    headline: 'Connecting orbital geometry with expressive web experiences',
    disciplines: ['Space', 'Art & Creative', 'Technology'],
    surface: 'card-lavender',
    reflection:
      'A year of wide-ranging exploration: studying aerospace systems through The Agnirva Space Internship Program and computer science via CS50x, while building WebGL kaleidoscopes, animated prisms, and contributing to Mood Indigo’s Indigo Art Project at IIT Bombay.',
    turningPoint:
      'Analytical engineering and visual artistry stopped feeling like separate tracks and began informing each other.',
    anchors: [
      'Agnirva Space Programme & CS50x',
      '3D Three.js art · Mood Indigo Art Project',
    ],
    motif: 'space',
  },
  {
    id: '2026-early-applied',
    era: 'Early 2026',
    chapterNumber: '05',
    phaseTitle: 'Applied ML, Civic Systems & Sustainability',
    headline: 'Directing technical builds toward real-world constraints',
    disciplines: ['Technology', 'Mathematics'],
    surface: 'card-ivory',
    reflection:
      'Focused on environmental rainfall indexing, IoT waste-monitoring concepts with municipal outreach, and hyperlocal material-exchange APIs alongside coursework in sustainable design and responsible AI. Co-organising campus technical sprints deepened collaborative leadership.',
    turningPoint:
      'Moving from standalone prototypes to systems grounded in civic, environmental, and user realities.',
    anchors: [
      'Environmental analytics & civic IoT',
      'UpCycle Connect · QuestIT & Genesis coordination',
    ],
    motif: 'ai-civic',
  },
  {
    id: '2026-late-synthesis',
    era: 'Mid – Late 2026',
    chapterNumber: '06',
    phaseTitle: 'Industrial Practice & Multidisciplinary Synthesis',
    headline: 'Shipping production web software, full-stack platforms & healthcare ML',
    disciplines: ['Technology', 'Mathematics', 'Art & Creative'],
    surface: 'card-blush',
    reflection:
      'Brought years of curiosity into production contexts: delivering a full-stack e-commerce platform during the HPCL Information Systems traineeship, winning the Sustainability track at SYRUS Hackathon alongside Team Intruders with predictive hospital bottleneck modelling, and building live web experiences at MyTravWay.',
    turningPoint:
      'Every earlier thread—maths, visual clarity, systems engineering, and teamwork—now converges in real products.',
    anchors: [
      'HPCL traineeship (AURA) & MyTravWay internship',
      'SYRUS Sustainability Win · Chikitsa Pravah',
    ],
    motif: 'synthesis',
  },
];
