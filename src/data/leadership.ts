export interface LeadershipEntry {
  id: string;
  numeral: string;
  title: string;
  context: string;
  detail: string;
  surface: 'card-ivory' | 'card-lavender' | 'card-blush';
}

export const LEADERSHIP_INTRO = {
  kicker: '06 · Leadership & Community',
  title: 'Leadership & Community',
  annotation: 'collaboration & campus initiative',
};

export const LEADERSHIP_ENTRIES: LeadershipEntry[] = [
  {
    id: 'questit-council',
    numeral: '01',
    title: 'QuestIT — VESIT IT Department Council',
    context: 'Departmental Student Council',
    detail:
      'Supporting student-led technical initiatives and departmental activities within VESIT’s IT council.',
    surface: 'card-ivory',
  },
  {
    id: 'genesis-hackathon',
    numeral: '02',
    title: 'Genesis Hackathon — Event Organisation',
    context: 'VESIT Technical Community',
    detail:
      'Coordinating planning, logistics, and participant operations for the campus hackathon.',
    surface: 'card-lavender',
  },
  {
    id: 'bmc-solid-waste',
    numeral: '03',
    title: 'Community Engagement — BMC Solid Waste Management Initiative',
    context: 'Project Swechchha · VESIT',
    detail:
      'Engaging with municipal solid-waste stakeholders to gather field insights for community waste monitoring.',
    surface: 'card-blush',
  },
  {
    id: 'multidisciplinary-collab',
    numeral: '04',
    title: 'Multidisciplinary Team Collaboration',
    context: 'Hackathons & Engineering Sprints',
    detail:
      'Working across backend, data modelling, and UI roles to ship cohesive prototypes under tight timelines.',
    surface: 'card-ivory',
  },
];
