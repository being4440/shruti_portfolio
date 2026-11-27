export interface CommunityItem {
  title: string;
  organisation: string;
  meta?: string;
  detail: string;
}

export interface LeadershipBlock {
  id: string;
  numeral: string;
  heading: string;
  summary: string;
  surface: 'card-ivory' | 'card-lavender' | 'card-blush';
  items: CommunityItem[];
}

export const LEADERSHIP_INTRO = {
  kicker: '06 · Leadership & Community',
  title: 'Leadership & Community',
  annotation: 'collaboration, initiative & campus contribution',
  subtitle:
    'Experiences beyond individual work — contributing, collaborating and taking initiative.',
  openingStatement:
    'Working across student technical councils, hackathon teams, and institutional projects has shaped how I coordinate with peers, share ownership under deadlines, and connect engineering work with wider communities.',
};

export const LEADERSHIP_BLOCKS: LeadershipBlock[] = [
  {
    id: 'technical-community',
    numeral: '01',
    heading: 'Technical Community Engagement',
    summary:
      'Contributing to departmental student initiatives, event coordination, and peer-driven technical activity at VESIT.',
    surface: 'card-ivory',
    items: [
      {
        title: 'QuestIT — VESIT IT Department Council',
        organisation: 'Vivekanand Education Society’s Institute of Technology',
        meta: 'Departmental Student Council',
        detail:
          'Participating in technical community initiatives and departmental student activities coordinated under QuestIT.',
      },
      {
        title: 'Genesis Hackathon — Event Organisation & Coordination',
        organisation: 'VESIT Technical Community',
        meta: 'Organising & Coordination',
        detail:
          'Involved in planning, coordinating, and supporting team logistics for the Genesis Hackathon.',
      },
      {
        title: 'Collaborative Technical Initiatives',
        organisation: 'Student Technical Communities',
        meta: 'Peer Collaboration',
        detail:
          'Active engagement in hackathon teams and collaborative technical activities alongside fellow students.',
      },
    ],
  },
  {
    id: 'hackathon-collaboration',
    numeral: '02',
    heading: 'Hackathons & Collaboration',
    summary:
      'Building and problem-solving inside multidisciplinary teams across competitive and community-led hackathon sprints.',
    surface: 'card-lavender',
    items: [
      {
        title: 'Multidisciplinary Team Collaboration',
        organisation: 'Multiple Hackathon Sprints',
        meta: 'Cross-functional Teamwork',
        detail:
          'Experience collaborating across backend, data modeling, and interface roles to scope and present working solutions under tight timelines.',
      },
      {
        title: 'SYRUS Hackathon 2026 — Team Intruders',
        organisation:
          'CodeCell++ & Tinkerers, Dept. of Computer Engineering, VESIT (with VESIT–IQAC)',
        meta: '9–10 October 2026 · Sustainability Track',
        detail:
          'Worked with Team Intruders on the Sustainability track (Sustainability P.S.I.), earning the Winner recognition in the sustainability domain.',
      },
      {
        title: 'TechSprint Hackathon 2025–26',
        organisation: 'Google Developer Group on Campus, VESIT',
        meta: '2025–26 · Participation',
        detail:
          'Participated in a collaborative team build during TechSprint Hackathon 2025–26.',
      },
    ],
  },
  {
    id: 'creative-institutional',
    numeral: '03',
    heading: 'Creative & Institutional Contributions',
    summary:
      'Bringing structured execution and civic engagement into inter-collegiate artistic work and institutional community projects.',
    surface: 'card-blush',
    items: [
      {
        title: 'Indigo Art Project — Mood Indigo 2025',
        organisation: 'IIT Bombay (55th Edition)',
        meta: '2025 · Creative Contribution',
        detail:
          'Contributed to the Indigo Art Project at Mood Indigo 2025, IIT Bombay, recognised for Outstanding Artistry and Execution.',
      },
      {
        title: 'Project Swechchha — Community Engagement Project',
        organisation:
          "VESIT Community Engagement Project · with BMC's Solid Waste Management Department",
        meta: 'Institutional Civic Collaboration',
        detail:
          "Collaborated on an IoT prototype addressing overflowing community dustbins in coordination with BMC's Solid Waste Management Department.",
      },
    ],
  },
];
