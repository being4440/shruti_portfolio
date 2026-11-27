export interface SkillCategory {
  id: string;
  category: string;
  surface: 'card-ivory' | 'card-lavender' | 'card-blush';
  skills: string[];
}

export const SKILLS_SECTION_META = {
  kicker: '03b · Technical Stack',
  title: 'My Technical Arsenal',
  annotation: 'tools of craft & inquiry',
  subtitle: 'Technologies I use to build, experiment and explore.',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    surface: 'card-ivory',
    skills: ['Python', 'C', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    surface: 'card-lavender',
    skills: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Three.js'],
  },
  {
    id: 'backend',
    category: 'Backend Development',
    surface: 'card-blush',
    skills: ['Flask', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'databases',
    category: 'Databases',
    surface: 'card-lavender',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    id: 'ai-ml',
    category: 'AI & Machine Learning',
    surface: 'card-ivory',
    skills: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'PyTorch', 'SHAP'],
  },
  {
    id: 'tools-platforms',
    category: 'Tools & Platforms',
    surface: 'card-blush',
    skills: ['Git', 'GitHub', 'Docker', 'Vercel', 'VS Code'],
  },
];
