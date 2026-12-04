export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'projects'
  | 'achievements'
  | 'leadership'
  | 'exploring'
  | 'contact';

export interface NavSection {
  id: SectionId;
  label: string;
  numeral: string;
}

export const NAV_SECTIONS: NavSection[] = [
  {id: 'home', label: 'Home', numeral: '01'},
  {id: 'about', label: 'About Me', numeral: '02'},
  {id: 'experience', label: 'Work Experience', numeral: '03'},
  {id: 'projects', label: 'Projects', numeral: '04'},
  {id: 'achievements', label: 'Achievements', numeral: '05'},
  {id: 'leadership', label: 'Leadership & Community', numeral: '06'},
  {id: 'exploring', label: 'Currently Exploring', numeral: '07'},
  {id: 'contact', label: 'Contact', numeral: '08'},
];

export interface ProfileConfig {
  name: string;
  themeTitle: string;
  tagline: string;
  supportingIntro: string;
  secondaryNote: string;
  academic: {
    degree: string;
    college: string;
    cgpa: string;
    cgpaNote: string;
    schooling: string[];
  };
  interests: string[];
  /**
   * Replace `portraitUrl` with the path to your actual photograph, e.g.
   * '/assets/portrait.jpg' or an imported file from `src/assets/images/`.
   * Set to `null` or `''` to hide or display the paper-cut archival mount.
   */
  portraitUrl: string | null;
  portraitPhotos: {src: string; webpSrcSet?: string; alt: string; caption: string}[];
  portraitCaption: string;
  showPortraitSlot: boolean;
  resume: {
    path: string;
    downloadFilename: string;
  };
  links: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export const PROFILE: ProfileConfig = {
  name: 'SHRUTI AWASTHI',
  themeTitle: 'Beyond the Expected',
  tagline: 'A little bit of strategy. A lot of curiosity.',
  supportingIntro:
    "Somewhere between algorithms and art, chessboards and paper folds, engineering and exploration — there's always something new to discover.",
  secondaryNote: 'An engineer by education. An explorer by nature.',
  academic: {
    degree: 'B.Tech Information Technology',
    college:
      "Vivekanand Education Society's Institute of Technology (VESIT), Mumbai",
    cgpa: '9.43',
    cgpaNote: 'through Semester IV (2024–2028)',
    schooling: [
      'Class XII (CBSE) · D.A.V. Public School, Nerul · 92.2% (2024)',
      'Class X (CBSE) · D.A.V. Public School, Nerul · 96.6% (2022)',
    ],
  },
  interests: [
    'Artificial Intelligence & Machine Learning',
    'Space Technology',
    'Satellite Data & Geospatial Intelligence',
    'Chess',
    'Origami',
    'Art & Creative Exploration',
  ],
  portraitUrl: '/assets/aistudio/Screenshot_2026-11-27_163355_99ba9f89.png',
  portraitPhotos: [
    {
      src: '/assets/aistudio/Screenshot_2026-11-27_163355_99ba9f89.png',
      webpSrcSet:
        '/assets/optimized/portrait-346.webp 346w, /assets/optimized/portrait-489.webp 489w',
      alt: 'Shruti Awasthi — Fairy Lights',
      caption: 'Warm Lights',
    },
  ],
  portraitCaption: 'Mumbai · Personal Journal',
  showPortraitSlot: true,
  resume: {
    path: '/assets/aistudio/resume_shruti_dec2026_b52e1f9f.pdf',
    downloadFilename: 'Shruti_Awasthi_Resume.pdf',
  },
  links: {
    github: 'https://github.com/being4440',
    linkedin: 'https://www.linkedin.com/in/shruti-awasthi-b6180835a/',
    email: 'shrutiawasthi2007@gmail.com',
  },
};

export const ABOUT_CONTENT = {
  kicker: '02 · About Me',
  title: 'A Mind That Likes to Explore.',
  annotation: 'notes on curiosity & craft',
  openingQuote: '“Curiosity rarely stays in one place.”',
  paragraphs: [
    'Some days it looks like a problem on a screen; other days it is a chessboard, a folded sheet of paper, or a question about how satellites trace the sky.',
    'I enjoy finding quiet connections between engineering, mathematics, chess, origami, art, and space—where an algorithm feels like strategy and geometry feels like craft. Not everything has to lead somewhere immediately; often the best work begins with simply wanting to understand.',
  ],
  closingQuote:
    '“I like the space between what I know and what I haven\'t figured out yet.”',
  principles: [
    {
      number: '01.',
      statement: 'Exploration before specialisation.',
    },
    {
      number: '02.',
      statement: 'Serious commitment once something feels meaningful.',
    },
    {
      number: '03.',
      statement: 'Never reducing oneself to one identity.',
    },
  ],
};
