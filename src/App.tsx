import {useCallback, useEffect, useRef, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {NAV_SECTIONS, SectionId} from './data/profile';
import {useTheme} from './context/ThemeContext';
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
import {PaperUniverseEntrySection} from './sections/PaperUniverseEntrySection';
import {
  PaperUniverseCanvas,
  PaperUniverseMode,
} from './components/PaperUniverseCanvas';
import {
  capturePortfolioSnapshot,
  PortfolioSnapshotCapture,
} from './three/universe/domFragmentSampler';
import {UNIVERSE_PALETTES} from './three/universe/paperUniverseMaterials';
import {ChaosModeProvider} from './components/ChaosModeController';
import {ChessEasterEggProvider} from './components/ChessEasterEggController';
import {ButterflyEffectProvider} from './components/ButterflyEffectController';
import {PianoEasterEggProvider} from './components/PianoEasterEggController';
import {FibonacciEasterEggProvider} from './components/FibonacciEasterEggController';
import {FieldGuideDiscoveryProvider} from './context/FieldGuideDiscoveryContext';

type UniverseStage = 'portfolio' | 'collapsing' | 'universe' | 'restoring';

export default function App() {
  const {theme} = useTheme();
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const scrollLockUntilRef = useRef<number>(0);

  const [universeStage, setUniverseStage] =
    useState<UniverseStage>('portfolio');
  const [collapsePhaseTremor, setCollapsePhaseTremor] = useState(false);
  const [domDematerialized, setDomDematerialized] = useState(false);
  const [snapshotCapture, setSnapshotCapture] =
    useState<PortfolioSnapshotCapture | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const tremorTimerRef = useRef<number>(0);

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
      if (universeStage !== 'portfolio') return;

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
  }, [universeStage]);

  // Lock page scrolling while inside Paper Universe / transitions
  useEffect(() => {
    if (universeStage === 'portfolio') {
      document.body.style.overflow = '';
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [universeStage]);

  // Dispose captured canvas atlas texture when returning to normal portfolio
  useEffect(() => {
    if (universeStage === 'portfolio' && snapshotCapture) {
      snapshotCapture.atlasTexture.dispose();
      setSnapshotCapture(null);
    }
  }, [universeStage, snapshotCapture]);

  useEffect(() => {
    return () => {
      if (tremorTimerRef.current) window.clearTimeout(tremorTimerRef.current);
    };
  }, []);

  const handleCrumblePortfolio = useCallback(() => {
    if (universeStage !== 'portfolio') return;

    savedScrollYRef.current = window.scrollY;
    const palette = UNIVERSE_PALETTES[theme] ?? UNIVERSE_PALETTES.lavender;
    const capture = capturePortfolioSnapshot(palette, 4);
    setSnapshotCapture(capture);

    setCollapsePhaseTremor(true);
    setDomDematerialized(false);
    setUniverseStage('collapsing');

    if (tremorTimerRef.current) window.clearTimeout(tremorTimerRef.current);
    tremorTimerRef.current = window.setTimeout(() => {
      setCollapsePhaseTremor(false);
    }, 520);
  }, [theme, universeStage]);

  const handleCollapseBackgroundSolid = useCallback(() => {
    setDomDematerialized(true);
  }, []);

  const handleCollapseComplete = useCallback(() => {
    setCollapsePhaseTremor(false);
    setDomDematerialized(true);
    setUniverseStage('universe');
  }, []);

  const handleRequestRestore = useCallback(() => {
    if (!snapshotCapture) {
      const palette = UNIVERSE_PALETTES[theme] ?? UNIVERSE_PALETTES.lavender;
      setSnapshotCapture(capturePortfolioSnapshot(palette, 4));
    }
    setDomDematerialized(false);
    setUniverseStage('restoring');
  }, [snapshotCapture, theme]);

  const handleRestoreComplete = useCallback(() => {
    setUniverseStage('portfolio');
    setCollapsePhaseTremor(false);
    setDomDematerialized(false);
    const targetY = savedScrollYRef.current;
    window.requestAnimationFrame(() => {
      window.scrollTo({top: targetY, behavior: 'auto'});
    });
  }, []);

  const showUniverseCanvas = universeStage !== 'portfolio';
  const canvasMode: PaperUniverseMode =
    universeStage === 'collapsing'
      ? 'collapsing'
      : universeStage === 'restoring'
        ? 'restoring'
        : 'universe';

  const hidePortfolioChrome = universeStage !== 'portfolio';

  return (
    <MotionConfig reducedMotion="user">
      <ChaosModeProvider disabled={universeStage !== 'portfolio'}>
        <ChessEasterEggProvider disabled={universeStage !== 'portfolio'}>
          <ButterflyEffectProvider disabled={universeStage !== 'portfolio'}>
            <PianoEasterEggProvider disabled={universeStage !== 'portfolio'}>
              <FibonacciEasterEggProvider
                disabled={universeStage !== 'portfolio'}
              >
                <FieldGuideDiscoveryProvider
                  paperUniverseLaunched={universeStage === 'universe'}
                  portfolioActive={universeStage === 'portfolio'}
                >
                <div
          className={`journal-paper-canvas min-h-screen text-[#352744] ${
            collapsePhaseTremor ? 'portfolio-tremor-active' : ''
          }`}
        >
          {/* Subtle handmade paper grain & fold creases */}
          <div
            className={`paper-grain-overlay transition-opacity duration-500 ${
              domDematerialized ? 'opacity-0' : ''
            }`}
            aria-hidden="true"
          />
          <div
            className={`paper-creases-overlay transition-opacity duration-500 ${
              domDematerialized ? 'opacity-0' : ''
            }`}
            aria-hidden="true"
          />

          {/* Thin Fixed 8-Square Vertical Chessboard Navigation (hidden when crumpled) */}
          {!hidePortfolioChrome && (
            <ChessNavigation
              activeSection={activeSection}
              onSelectSection={handleSelectSection}
            />
          )}

          {/* All Portfolio Sections + Final Paper Universe Entry Experiment */}
          <main
            aria-hidden={domDematerialized}
            className={`relative z-10 md:pl-[68px] lg:pl-[78px] transition-opacity duration-500 ${
              domDematerialized
                ? 'opacity-0 pointer-events-none'
                : 'opacity-100'
            }`}
          >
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
            <PaperUniverseEntrySection
              onCrumble={handleCrumblePortfolio}
              disabled={universeStage !== 'portfolio'}
            />
          </main>

          {/* Full-Screen Interactive 3D Paper Crumple & Minimal Paper Ball Scene */}
          {showUniverseCanvas && (
            <PaperUniverseCanvas
              mode={canvasMode}
              theme={theme}
              snapshot={snapshotCapture}
              onCollapseBackgroundSolid={handleCollapseBackgroundSolid}
              onCollapseComplete={handleCollapseComplete}
              onRequestRestore={handleRequestRestore}
              onRestoreComplete={handleRestoreComplete}
            />
          )}
                </div>
                </FieldGuideDiscoveryProvider>
              </FibonacciEasterEggProvider>
            </PianoEasterEggProvider>
          </ButterflyEffectProvider>
        </ChessEasterEggProvider>
      </ChaosModeProvider>
    </MotionConfig>
  );
}
