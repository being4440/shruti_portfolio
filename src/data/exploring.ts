export interface ExploringEntry {
  id: string;
  topic: string;
  tag: string;
  note: string;
  motif: 'pytorch' | 'geospatial' | 'orbital' | 'origami';
  linkLabel?: string;
  linkUrl?: string;
}

export const EXPLORING_ENTRIES: ExploringEntry[] = [
  {
    id: 'pytorch-ml',
    topic: 'AI / ML & PyTorch',
    tag: 'Ongoing · 2026',
    note: 'Neural architectures, training loops, and representation learning.',
    motif: 'pytorch',
    linkLabel: 'GitHub',
    linkUrl: 'https://github.com/being4440',
  },
  {
    id: 'satellite-geospatial',
    topic: 'Satellite Imagery & Geospatial Intelligence',
    tag: 'Current Focus',
    note: 'Multi-spectral Earth observation and spatial pattern analysis.',
    motif: 'geospatial',
  },
  {
    id: 'space-tech',
    topic: 'Small-Satellite Systems & Orbital Mechanics',
    tag: 'Continuing Study',
    note: 'CubeSat subsystems, orbital geometry, and constellation visibility.',
    motif: 'orbital',
  },
  {
    id: 'creative-code',
    topic: 'Origami Geometry & Creative Computing',
    tag: 'Journal Notes',
    note: 'Folding mathematics, 3D motion, and tactile web craft.',
    motif: 'origami',
  },
];
