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
    'Working across student technical councils, event organisation teams, and civic initiatives has shaped how I coordinate with peers, take responsibility under timelines, and collaborate across disciplines.',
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
          'Involved in planning, coordinating, and supporting event logistics for the Genesis Hackathon.',
      },
      {
        title: 'Collaborative Technical Initiatives',
        organisation: 'Student Technical Communities',
        meta: 'Peer Collaboration',
        detail:
          'Contributing to peer technical sessions, team-based sprints, and student engineering activities alongside fellow undergraduates.',
      },
    ],
  },
  {
    id: 'teamwork-civic-coordination',
    numeral: '02',
    heading: 'Teamwork & Civic Coordination',
    summary:
      'Coordinating across technical, artistic, and civic roles during multidisciplinary team builds and institutional outreach.',
    surface: 'card-lavender',
    items: [
      {
        title: 'Multidisciplinary Sprint Collaboration',
        organisation: 'Interdisciplinary Student Teams',
        meta: 'Cross-Functional Teamwork',
        detail:
          'Collaborating across backend engineering, data modelling, and interface design roles to scope and present cohesive solutions under tight event schedules.',
      },
      {
        title: 'Community Engagement Field Coordination',
        organisation: 'VESIT Semester IV Community Engagement Programme',
        meta: 'Civic Outreach',
        detail:
          'Engaged with municipal solid-waste management stakeholders to gather field requirements for community-level smart waste monitoring.',
      },
    ],
  },
];
