export interface GrowthMilestone {
  id: string;
  year: string;
  title: string;
  summary: string;
  motif: 'art' | 'math' | 'foundations' | 'space' | 'synthesis';
  surface: 'card-blush' | 'card-lavender' | 'card-ivory';
}

export const MAKING_OF_ME_META = {
  kicker: '02b · Personal Timeline',
  title: 'The Making of Me',
  annotation: 'five moments that shaped how I think',
  lead: 'How curiosity moved from observation and proof to systems, space, and craft.',
};

export const MAKING_OF_ME_CHAPTERS: GrowthMilestone[] = [
  {
    id: '2018-observation',
    year: '2018',
    title: 'Observation & Paper Form',
    summary:
      'Early drawing and paper-folding practice trained an eye for proportion, geometry, and quiet detail.',
    motif: 'art',
    surface: 'card-blush',
  },
  {
    id: '2022-proof-strategy',
    year: '2022',
    title: 'Proof & First-Principles Thinking',
    summary:
      'Olympiad mathematics and chess shifted my focus from memorised steps to structured reasoning.',
    motif: 'math',
    surface: 'card-lavender',
  },
  {
    id: '2024-systems',
    year: '2024',
    title: 'Logic into Living Software',
    summary:
      'Entering engineering sparked the transition from abstract puzzles to interactive systems people use.',
    motif: 'foundations',
    surface: 'card-ivory',
  },
  {
    id: '2025-space-craft',
    year: '2025',
    title: 'Space Systems & 3D Geometry',
    summary:
      'Studying orbital concepts alongside 3D web art showed how engineering and visual craft reinforce each other.',
    motif: 'space',
    surface: 'card-lavender',
  },
  {
    id: '2026-real-world',
    year: '2026',
    title: 'Building for Real Constraints',
    summary:
      'Bringing machine learning, full-stack engineering, and team leadership to practical challenges.',
    motif: 'synthesis',
    surface: 'card-blush',
  },
];
