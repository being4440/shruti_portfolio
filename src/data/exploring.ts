export interface ExploringSubEntry {
  title: string;
  note: string;
}

export interface ExploringEntry {
  id: string;
  topic: string;
  tag: string;
  note: string;
  motif: 'pytorch' | 'geospatial' | 'neural' | 'origami';
  linkLabel?: string;
  linkUrl?: string;
  subEntries?: ExploringSubEntry[];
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
    id: 'neural-bci',
    topic: 'Artificial Neural Networks & Brain-Computer Interfaces',
    tag: 'Continuing Study',
    note: 'Inspired by biological neurons and synapses, layers of nodes learn patterns from data.',
    motif: 'neural',
    subEntries: [
      {
        title: 'Artificial Neural Networks (ANNs)',
        note: 'Inspired by biological neurons and synapses, layers of nodes learn patterns from data.',
      },
      {
        title: 'Brain-Computer Interfaces (BCIs)',
        note: 'Machine learning decodes EEG and fMRI brain signals to control prosthetics or translate thoughts into text.',
      },
    ],
  },
  {
    id: 'creative-code',
    topic: 'Origami Geometry & Creative Computing',
    tag: 'Journal Notes',
    note: 'Folding mathematics, 3D motion, and tactile web craft.',
    motif: 'origami',
  },
];
