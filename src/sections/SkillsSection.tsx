import {motion} from 'motion/react';
import {
  Atom,
  Box,
  BrainCircuit,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Github,
  Globe,
  Layers,
  Layout,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Triangle,
  Wind,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import {SKILL_CATEGORIES, SKILLS_SECTION_META} from '../data/skills';
import {SectionHeading} from '../components/SectionHeading';

function getCategoryIcon(id: string) {
  const cls = 'w-4 h-4 text-[#5E478C] shrink-0';
  switch (id) {
    case 'languages':
      return <Code2 className={cls} />;
    case 'frontend':
      return <Layout className={cls} />;
    case 'backend':
      return <Server className={cls} />;
    case 'databases':
      return <Database className={cls} />;
    case 'ai-ml':
      return <BrainCircuit className={cls} />;
    case 'tools-platforms':
      return <Wrench className={cls} />;
    default:
      return <Layers className={cls} />;
  }
}

function SkillIcon({name}: {name: string}) {
  const cls = 'w-3.5 h-3.5 text-[#5E478C] shrink-0';

  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3c-3 0-4.5 1.2-4.5 3.2V9h5.5v1.5H6.5C4.5 10.5 3 12 3 14.8c0 2.7 1.4 4.2 3.5 4.2H9v-2.6c0-1.9 1.3-3.4 3.4-3.4h4.2c1.6 0 2.9-1.2 2.9-2.9V6.2C19.5 4.2 17.5 3 12 3Z" />
          <circle cx="10" cy="6.2" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'C':
      return <Terminal className={cls} />;
    case 'Java':
      return <Cpu className={cls} />;
    case 'JavaScript':
      return <FileCode2 className={cls} />;
    case 'TypeScript':
      return <Code2 className={cls} />;
    case 'SQL':
      return <Database className={cls} />;
    case 'React.js':
      return <Atom className={cls} />;
    case 'HTML':
      return <Globe className={cls} />;
    case 'CSS':
      return <Palette className={cls} />;
    case 'Tailwind CSS':
      return <Wind className={cls} />;
    case 'Three.js':
      return <Box className={cls} />;
    case 'Flask':
      return <Flame className={cls} />;
    case 'FastAPI':
      return <Zap className={cls} />;
    case 'Node.js':
      return <Server className={cls} />;
    case 'Express.js':
      return <Workflow className={cls} />;
    case 'REST APIs':
      return <Globe className={cls} />;
    case 'MySQL':
    case 'PostgreSQL':
    case 'MongoDB':
    case 'SQLite':
      return <Database className={cls} />;
    case 'Pandas':
    case 'NumPy':
    case 'Scikit-learn':
    case 'XGBoost':
      return <Sparkles className={cls} />;
    case 'PyTorch':
      return <Flame className={cls} />;
    case 'SHAP':
      return <BrainCircuit className={cls} />;
    case 'Git':
      return <GitBranch className={cls} />;
    case 'GitHub':
      return <Github className={cls} />;
    case 'Docker':
      return <Container className={cls} />;
    case 'Vercel':
      return <Triangle className={cls} />;
    case 'VS Code':
      return <Code2 className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="spread-parchment border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeading
          kicker={SKILLS_SECTION_META.kicker}
          title={SKILLS_SECTION_META.title}
          headingId="skills-heading"
          annotation={SKILLS_SECTION_META.annotation}
          subtitle={SKILLS_SECTION_META.subtitle}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, idx) => {
            const glassSurface =
              group.surface === 'card-lavender'
                ? 'glass-lavender'
                : group.surface === 'card-blush'
                  ? 'glass-blush'
                  : 'glass-ivory';

            return (
              <motion.div
                key={group.id}
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${glassSurface} glass-hover-lift p-6`}
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#514064]/18">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(group.id)}
                    <h3 className="text-[13px] sm:text-[13.5px] uppercase tracking-[0.14em] text-[#5E478C] font-semibold">
                      {group.category}
                    </h3>
                  </div>
                  <span className="text-[11.5px] font-medium text-[#72627F] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="glass-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13.5px] font-medium text-[#352744] hover:shadow-[0_4px_12px_rgba(94,71,140,0.14)]"
                    >
                      <SkillIcon name={skill} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
