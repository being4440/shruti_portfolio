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
import type {PaperUniverseMode} from './components/PaperUniverseCanvas';
import type {PortfolioSnapshotCapture} from './three/universe/domFragmentSampler';
import {ChaosModeProvider} from './components/ChaosModeController';
import {ChessEasterEggProvider} from './components/ChessEasterEggController';
import {ButterflyEffectProvider} from './components/ButterflyEffectController';
import {PianoEasterEggProvider} from './components/PianoEasterEggController';
import {FibonacciEasterEggProvider} from './components/FibonacciEasterEggController';
import {FieldGuideDiscoveryProvider} from './context/FieldGuideDiscoveryContext';
import {
  prefetchChunk,
  SafeLazyOverlay,
  useRetryableLazy,
} from './utils/lazySafe';

const loadPaperUniverseCanvas = () =>
  import('./components/PaperUniverseCanvas').then((m) => ({
    default: m.PaperUniverseCanvas,
  }));
const loadDomFragmentSampler = () =>
  import('./three/universe/domFragmentSampler');
const loadPaperUniverseMaterials = () =>
  import('./three/universe/paperUniverseMaterials');

type UniverseStage = 'portfolio' | 'collapsing' | 'universe' | 'restoring';

const NAV_SELECT_EVENT = 'portfolio-nav-select';

function ScrollSpyChessNavigation({
  hidden,
  scrollSpyEnabled,
  onSelectSection,
}: {
  hidden: boolean;
  scrollSpyEnabled: boolean;
  onSelectSection: (id: SectionId) => void;
}) {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const scrollLockUntilRef = useRef<number>(0);

  useEffect(() => {
    const onNavSelect = (e: Event) => {
      const id = (e as CustomEvent<SectionId>).detail;
      if (id) {
        setActiveSection(id);
        scrollLockUntilRef.current = Date.now() + 850;
      }
    };
    window.addEventListener(NAV_SELECT_EVENT, onNavSelect);
    return () => window.removeEventListener(NAV_SELECT_EVENT, onNavSelect);
  }, []);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return;
      if (!scrollSpyEnabled) return;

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
  }, [scrollSpyEnabled]);

  if (hidden) return null;

  return (
    <ChessNavigation
      activeSection={activeSection}
      onSelectSection={onSelectSection}
    />
  );
}

export default function App() {
  const {theme} = useTheme();

  const [universeStage, setUniverseStage] =
    useState<UniverseStage>('portfolio');
  const [collapsePhaseTremor, setCollapsePhaseTremor] = useState(false);
  const [domDematerialized, setDomDematerialized] = useState(false);
  const [snapshotCapture, setSnapshotCapture] =
    useState<PortfolioSnapshotCapture | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const tremorTimerRef = useRef<number>(0);
  const isCrumblingRef = useRef(false);
  const {
    LazyComponent: LazyPaperUniverseCanvas,
    retryNonce: universeRetryNonce,
    resetRetry: resetUniverseRetry,
  } = useRetryableLazy(loadPaperUniverseCanvas);

  const handlePrefetchUniverse = useCallback(() => {
    prefetchChunk(loadPaperUniverseCanvas);
    prefetchChunk(loadDomFragmentSampler);
    prefetchChunk(loadPaperUniverseMaterials);
  }, []);

  const handleSelectSection = useCallback((id: SectionId) => {
    window.dispatchEvent(
      new CustomEvent<SectionId>(NAV_SELECT_EVENT, {detail: id}),
    );

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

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
    if (universeStage !== 'portfolio' || isCrumblingRef.current) return;
    isCrumblingRef.current = true;
    const capturedScrollY = window.scrollY;

    void Promise.all([
      loadDomFragmentSampler(),
      loadPaperUniverseMaterials(),
      loadPaperUniverseCanvas(),
    ])
      .then(([{capturePortfolioSnapshot}, {UNIVERSE_PALETTES}]) => {
        savedScrollYRef.current = capturedScrollY;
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
      })
      .catch(() => {
        // Offline or chunk load error: leave portfolio safely intact for retry
        setCollapsePhaseTremor(false);
        setDomDematerialized(false);
        setUniverseStage('portfolio');
      })
      .finally(() => {
        isCrumblingRef.current = false;
      });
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
      void Promise.all([
        loadDomFragmentSampler(),
        loadPaperUniverseMaterials(),
      ])
        .then(([{capturePortfolioSnapshot}, {UNIVERSE_PALETTES}]) => {
          const palette = UNIVERSE_PALETTES[theme] ?? UNIVERSE_PALETTES.lavender;
          setSnapshotCapture(capturePortfolioSnapshot(palette, 4));
          setDomDematerialized(false);
          setUniverseStage('restoring');
        })
        .catch(() => {
          setDomDematerialized(false);
          setUniverseStage('portfolio');
        });
      return;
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
          <ScrollSpyChessNavigation
            hidden={hidePortfolioChrome}
            scrollSpyEnabled={universeStage === 'portfolio'}
            onSelectSection={handleSelectSection}
          />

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
              onPrefetch={handlePrefetchUniverse}
              disabled={universeStage !== 'portfolio'}
            />
          </main>

          {/* Full-Screen Interactive 3D Paper Crumple & Minimal Paper Ball Scene */}
          {showUniverseCanvas && (
            <SafeLazyOverlay
              resetKey={universeRetryNonce}
              onError={() => {
                setCollapsePhaseTremor(false);
                setDomDematerialized(false);
                setUniverseStage('portfolio');
                resetUniverseRetry();
              }}
            >
              <LazyPaperUniverseCanvas
                mode={canvasMode}
                theme={theme}
                snapshot={snapshotCapture}
                onCollapseBackgroundSolid={handleCollapseBackgroundSolid}
                onCollapseComplete={handleCollapseComplete}
                onRequestRestore={handleRequestRestore}
                onRestoreComplete={handleRestoreComplete}
              />
            </SafeLazyOverlay>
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
