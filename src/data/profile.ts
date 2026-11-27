export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'projects'
  | 'achievements'
  | 'beyond'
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
  {id: 'beyond', label: 'Beyond Code', numeral: '06'},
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
  portraitPhotos: {src: string; alt: string; caption: string}[];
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
    cgpaNote: 'through Semester 4 (2024–2028)',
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
  portraitUrl: '/assets/aistudio/Screenshot_2026-11-27_163240_a9ab8651.png',
  portraitPhotos: [
    {
      src: '/assets/aistudio/Screenshot_2026-11-27_163240_a9ab8651.png',
      alt: 'Shruti Awasthi — Evening Lights',
      caption: 'Evening Lights',
    },
    {
      src: '/assets/aistudio/Screenshot_2026-11-27_163323_3da64550.png',
      alt: 'Shruti Awasthi — Campus Morning',
      caption: 'Mumbai · Sunlit Campus',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-10-19_at_11.31.54_AM__2__106da07b.jpeg',
      alt: 'Shruti Awasthi — Festive Evening',
      caption: 'Festive Evening',
    },
    {
      src: '/assets/aistudio/Screenshot_2026-11-27_163355_99ba9f89.png',
      alt: 'Shruti Awasthi — Fairy Lights',
      caption: 'Warm Lights',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-10-17_at_dhwefiuo10.20.17_AM_380ff70c.jpeg',
      alt: 'Shruti Awasthi — Celebration',
      caption: 'Celebration Night',
    },
    {
      src: '/assets/aistudio/Screenshot_2026-11-27_163251_bcc06aa7.png',
      alt: 'Shruti Awasthi — Outdoors',
      caption: 'Sunlit Drive',
    },
  ],
  portraitCaption: 'Mumbai · Personal Journal',
  showPortraitSlot: true,
  resume: {
    path: '/resume.pdf',
    downloadFilename: 'Shruti_Awasthi_Resume.pdf',
  },
  links: {
    github: 'https://github.com/being4440',
    linkedin: 'https://www.linkedin.com/in/shruti-awasthi-b6180835a/',
    email: '2024.shruti.awasthi@ves.ac.in',
  },
};

export const ABOUT_CONTENT = {
  kicker: '02 · About Me',
  title: 'A Mind That Likes to Explore.',
  annotation: 'notes on curiosity & craft',
  lead: 'Before a line of code is written or a problem is modeled, there is usually a quiet question sitting on paper. I am drawn to the intersections where different disciplines speak to one another—where predictive modeling meets human operations, where a folded paper crease illuminates satellite deployment, and where a chess endgame mirrors patient system design.',
  narrative:
    'Whether I am training an XGBoost classifier on hospital queues, learning orbital geometry, folding modular polyhedra, or sketching in a notebook, I treat technical engineering and creative practice as extensions of the same curiosity. I prefer building from first principles, observing closely, and letting genuine wonder guide what I learn next.',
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
