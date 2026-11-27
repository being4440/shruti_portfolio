export type BeyondCategory = 'all' | 'chess' | 'origami' | 'art' | 'music';

export interface GalleryPlate {
  id: string;
  category: Exclude<BeyondCategory, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  note: string;
  /**
   * Place your actual photograph path here (e.g. '/assets/gallery/origami-1.jpg').
   * Leave empty ('') to show an illustrated studio plate placeholder that you
   * can also test interactively with local files in the browser.
   */
  imageUrl: string;
  plateTheme: 'chess' | 'origami' | 'art' | 'music';
}

export const CHESS_PROFILE = {
  heading: 'Sixty-Four Squares of Patience',
  ratingLabel: 'Rating / Federation ID',
  ratingValue: 'Add your chess rating here (editable in gallery.ts)',
  story:
    'Chess is where analytical calculation meets intuition under time pressure. Every quiet pawn move shapes a landscape twenty moves later—much like designing resilient systems or planning a multi-step proof.',
  memories: [
    'Opening repertoire & endgame notebooks kept beside tournament boards.',
    'Space reserved for favourite annotated games and inter-collegiate tournament photos.',
  ],
};

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'chess-plate-1',
    category: 'chess',
    categoryLabel: 'Chess',
    title: 'Tournament Board & Annotated Notes',
    subtitle: 'Upload slot · Tournament photograph',
    note: 'Reserved for your real tournament photographs, chessboard snapshots, and memorable endgame positions.',
    imageUrl: '',
    plateTheme: 'chess',
  },
  {
    id: 'origami-plate-1',
    category: 'origami',
    categoryLabel: 'Origami',
    title: 'Modular Polyhedra & Geometric Folds',
    subtitle: 'Upload slot · Handmade paper structure',
    note: 'A single uncut sheet transformed through valley and mountain creases—studying symmetry, tension, and paper memory.',
    imageUrl: '',
    plateTheme: 'origami',
  },
  {
    id: 'origami-plate-2',
    category: 'origami',
    categoryLabel: 'Origami',
    title: 'Paper Experiments & Folded Wings',
    subtitle: 'Upload slot · Close-up paper craft',
    note: 'Close-up studies of textured papers, tessellations, and origami wing forms.',
    imageUrl: '',
    plateTheme: 'origami',
  },
  {
    id: 'art-plate-1',
    category: 'art',
    categoryLabel: 'Art',
    title: 'Sketchbook Studies & Pencil Drawings',
    subtitle: 'Upload slot · Sketches & drawings',
    note: 'Quiet studies in graphite, ink, and colour—observing light, proportion, and hand-drawn detail.',
    imageUrl: '',
    plateTheme: 'art',
  },
  {
    id: 'art-plate-2',
    category: 'art',
    categoryLabel: 'Art',
    title: 'Paintings & Creative Experiments',
    subtitle: 'Upload slot · Painting / mixed media',
    note: 'Space for your paintings, handmade cards, and visual experiments—click to view in the full-screen lightbox.',
    imageUrl: '',
    plateTheme: 'art',
  },
  {
    id: 'music-plate-1',
    category: 'music',
    categoryLabel: 'Music & Other Interests',
    title: 'Piano Sessions & Quiet Evenings',
    subtitle: 'Upload slot · Piano & creative rituals',
    note: 'Learning pieces measure by measure at the piano—where rhythm, phrasing, and focused stillness meet.',
    imageUrl: '',
    plateTheme: 'music',
  },
];

export const MUSIC_AND_INTERESTS = [
  {
    title: 'Piano',
    note: 'Practising melodies and harmonies at the keyboard—an anchor of calm and musical expression outside coursework.',
  },
  {
    title: 'Reading & Notebooks',
    note: 'Collecting ideas across mathematics, space exploration, literature, and design inside handwritten journals.',
  },
  {
    title: 'Creative Making',
    note: 'Paper crafts, sketching, and small handmade keepsakes where patience matters more than speed.',
  },
];
