export interface AchievementEntry {
  id: string;
  category: string;
  year: string;
  title: string;
  organisation: string;
  description: string;
  /**
   * Optional path to a certificate image or supporting link.
   */
  attachmentLabel?: string;
  attachmentUrl?: string;
  isPlaceholder?: boolean;
}

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'syrus-hackathon',
    category: 'Hackathon Win',
    year: '2025',
    title: 'SYRUS Hackathon — Sustainability Domain Winner',
    organisation: 'SYRUS Hackathon · 400+ Registered Teams',
    description:
      'Awarded first place in the sustainability domain amidst 400+ competing teams for building a grounded, practical sustainability platform.',
    attachmentLabel: 'Certificate / Photo slot (editable)',
    attachmentUrl: '',
  },
  {
    id: 'inmotc',
    category: 'Mathematics Olympiad',
    year: '2023',
    title: 'INMOTC — Indian National Mathematical Olympiad Training Camp',
    organisation: 'HBCSE–TIFR',
    description:
      'Selected for the Indian National Mathematical Olympiad Training Camp at HBCSE–TIFR, engaging deeply with proof-based mathematics, combinatorics, and number theory.',
    attachmentLabel: 'HBCSE–TIFR Invitation / Memory slot',
    attachmentUrl: '',
  },
  {
    id: 'ioqm',
    category: 'Mathematics Olympiad',
    year: '2022',
    title: 'IOQM Qualifier',
    organisation: 'Indian Olympiad Qualifier in Mathematics',
    description:
      'Qualified the Indian Olympiad Qualifier in Mathematics through non-routine analytical problem solving.',
    attachmentLabel: 'Scorecard / Certificate slot',
    attachmentUrl: '',
  },
  {
    id: 'academic-cgpa',
    category: 'Academic Record',
    year: '2022–2026',
    title: '9.43 CGPI through Semester IV',
    organisation: 'VESIT, University of Mumbai · B.Tech IT',
    description:
      'Maintained a 9.43 CGPI in B.Tech Information Technology alongside 92.2% in Class XII (CBSE, 2024) and 96.6% in Class X (CBSE, 2022) at D.A.V. Public School, Nerul.',
  },
  {
    id: 'chess-milestones',
    category: 'Chess',
    year: 'Ongoing',
    title: 'Competitive Chess Milestones & Tournaments',
    organisation: 'Personal Chess Log (Editable)',
    description:
      'Dedicated journal entry for official tournament finishes, FIDE / rapid rating updates, and inter-collegiate chess honours—ready for personal records.',
    attachmentLabel: 'Tournament Photo / Score Sheet slot',
    attachmentUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'certifications',
    category: 'Foundations',
    year: '2025–26',
    title: 'Harvard CS50x & Oracle Academy Java Programming',
    organisation: 'Harvard University · Oracle Academy (90 Hours)',
    description:
      'Completed CS50x Introduction to Computer Science (2025) and Oracle Academy 90-hour Java Programming curriculum (2025–26).',
  },
];
