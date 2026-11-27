import {useCallback, useEffect, useRef, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {NAV_SECTIONS, SectionId} from './data/profile';
import {ChessNavigation} from './components/ChessNavigation';
import {HomeSection} from './sections/HomeSection';
import {AboutSection} from './sections/AboutSection';
import {MakingOfMeSection} from './sections/MakingOfMeSection';
import {ExperienceSection} from './sections/ExperienceSection';
import {SkillsSection} from './sections/SkillsSection';
import {ProjectsSection} from './sections/ProjectsSection';
import {AchievementsSection} from './sections/AchievementsSection';
import {LeadershipSection} from './sections/LeadershipSection';
import {ExploringSection} from './sections/ExploringSection';
import {ContactSection} from './sections/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const scrollLockUntilRef = useRef<number>(0);

  const handleSelectSection = useCallback((id: SectionId) => {
    setActiveSection(id);
    // Prevent scroll-spy jitter during smooth scroll travel across intermediate sections
    scrollLockUntilRef.current = Date.now() + 850;

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return;

      const viewportThreshold = window.innerHeight * 0.36;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 60) {
        setActiveSection('contact');
        return;
      }

      let current: SectionId = 'home';
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportThreshold) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveFromScroll();
      });
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    updateActiveFromScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="journal-paper-canvas min-h-screen text-[#352744]">
        {/* Subtle handmade paper grain & fold creases */}
        <div className="paper-grain-overlay" aria-hidden="true" />
        <div className="paper-creases-overlay" aria-hidden="true" />

        {/* Thin Fixed 8-Square Vertical Chessboard Navigation with Traveling White Queen */}
        <ChessNavigation
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />

        {/* All 8 Sections with Left Rail Clearance on Desktop */}
        <main className="relative z-10 md:pl-[68px] lg:pl-[78px]">
          <HomeSection onNavigate={handleSelectSection} />
          <AboutSection />
          <MakingOfMeSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <LeadershipSection />
          <ExploringSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
