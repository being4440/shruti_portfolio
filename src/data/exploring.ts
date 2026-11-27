export interface ExploringEntry {
  id: string;
  topic: string;
  date: string;
  note: string;
  linkLabel?: string;
  linkUrl?: string;
  imageUrl?: string;
}

export const EXPLORING_ENTRIES: ExploringEntry[] = [
  {
    id: 'pytorch-ml',
    topic: 'AI / ML & PyTorch',
    date: 'Ongoing · 2026',
    note: 'Deepening hands-on fluency in PyTorch—moving from tabular gradient-boosted workflows toward neural architectures, training loops, and representation learning.',
    linkLabel: 'GitHub Experiments',
    linkUrl: 'https://github.com/being4440',
  },
  {
    id: 'satellite-geospatial',
    topic: 'Satellite Imagery & Geospatial Intelligence',
    date: 'Current Focus',
    note: 'Exploring how multi-spectral Earth-observation imagery and spatial geometry reveal urban patterns, environmental change, and resource flows.',
  },
  {
    id: 'space-tech',
    topic: 'Small-Satellite Systems & Orbital Mechanics',
    date: 'Continuing Study',
    note: 'Continuing independent study in satellite subsystems, orbital geometry, and constellation visibility modeling.',
  },
  {
    id: 'creative-code',
    topic: 'Origami Geometry & Creative Computing',
    date: 'Journal Notes',
    note: 'Investigating how folding algorithms, CSS 3D kinematics, and tactile illustration can make technical interfaces feel human and memorable.',
  },
];
