import {useCallback, useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {HelpCircle, Music, Volume2, VolumeX, X} from 'lucide-react';
import {useTheme} from '../context/ThemeContext';
import {PianoAudioEngine} from '../piano/pianoAudio';
import {
  BLACK_KEYS,
  KEY_BY_NOTE,
  KEY_BY_SHORTCUT,
  PIANO_CLUES,
  TARGET_MELODY_SEQUENCE,
  WHITE_KEYS,
} from '../piano/pianoConfig';
import {PIANO_THEMES} from '../piano/pianoThemes';
import {
  prefetchChunk,
  SafeLazyOverlay,
  useRetryableLazy,
} from '../utils/lazySafe';

const loadBellaCiaoMagicPanel = () =>
  import('./BellaCiaoMagicPanel').then((m) => ({
    default: m.BellaCiaoMagicPanel,
  }));

interface PianoChamberProps {
  isOpen: boolean;
  attemptId: number;
  soundEnabled: boolean;
  onToggleSound: (next: boolean) => void;
  onClose: () => void;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    tag === 'OPTION'
  ) {
    return true;
  }
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

export function PianoChamber({
  isOpen,
  attemptId,
  soundEnabled,
  onToggleSound,
  onClose,
}: PianoChamberProps) {
  const {theme} = useTheme();
  const palette = PIANO_THEMES[theme] ?? PIANO_THEMES.lavender;

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [pressedNotes, setPressedNotes] = useState<Record<string, boolean>>({});
  const [matchedStep, setMatchedStep] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [revealedClues, setRevealedClues] = useState(0);
  const [noteEcho, setNoteEcho] = useState<{id: number; label: string} | null>(
    null,
  );
  const [showOpeningWhisper, setShowOpeningWhisper] = useState(false);
  const [isMagicOpen, setIsMagicOpen] = useState(false);
  const [hasOpenedMagic, setHasOpenedMagic] = useState(false);
  const {
    LazyComponent: LazyBellaCiaoMagicPanel,
    retryNonce: magicRetryNonce,
    resetRetry: resetMagicRetry,
  } = useRetryableLazy(loadBellaCiaoMagicPanel);

  const audioRef = useRef<PianoAudioEngine | null>(null);
  const activeSourcesRef = useRef<Map<string, Set<string>>>(new Map());
  const matchedStepRef = useRef(0);
  const unlockedRef = useRef(false);
  const soundEnabledRef = useRef(soundEnabled);
  const echoTimerRef = useRef<number>(0);
  const echoCounterRef = useRef(0);

  soundEnabledRef.current = soundEnabled;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Lazy-create audio engine once and dispose cleanly on unmount
  useEffect(() => {
    const engine = new PianoAudioEngine();
    audioRef.current = engine;
    return () => {
      engine.dispose();
      audioRef.current = null;
    };
  }, []);

  // Keep audio engine synced to soundEnabled preference without auto-starting while closed
  useEffect(() => {
    if (!audioRef.current) return;
    if (!isOpen) {
      audioRef.current.stopAll();
      return;
    }
    void audioRef.current.setEnabled(soundEnabled);
  }, [isOpen, soundEnabled]);

  const releaseAllKeysAndAudio = useCallback(() => {
    activeSourcesRef.current.clear();
    setPressedNotes({});
    audioRef.current?.stopAll();
  }, []);

  // Reset attempt state whenever opened fresh or closed (including magic overlay)
  useEffect(() => {
    if (!isOpen) {
      setIsMagicOpen(false);
      releaseAllKeysAndAudio();
      if (echoTimerRef.current) window.clearTimeout(echoTimerRef.current);
      setNoteEcho(null);
      setShowOpeningWhisper(false);
      return;
    }

    setIsMagicOpen(false);
    matchedStepRef.current = 0;
    unlockedRef.current = false;
    setMatchedStep(0);
    setUnlocked(false);
    setRevealedClues(0);
    setNoteEcho(null);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShowOpeningWhisper(true);
      const t = window.setTimeout(() => setShowOpeningWhisper(false), 720);
      return () => window.clearTimeout(t);
    }
  }, [attemptId, isOpen, releaseAllKeysAndAudio]);

  useEffect(() => {
    return () => {
      if (echoTimerRef.current) window.clearTimeout(echoTimerRef.current);
    };
  }, []);

  const triggerNoteDown = useCallback((noteId: string, sourceId: string) => {
    const def = KEY_BY_NOTE[noteId];
    if (!def) return;

    let sources = activeSourcesRef.current.get(noteId);
    if (!sources) {
      sources = new Set();
      activeSourcesRef.current.set(noteId, sources);
    }
    const alreadyHeldBySource = sources.has(sourceId);
    sources.add(sourceId);
    if (alreadyHeldBySource) return;

    const wasAlreadyDown = sources.size > 1;
    setPressedNotes((prev) => (prev[noteId] ? prev : {...prev, [noteId]: true}));

    if (wasAlreadyDown) return;

    // Play synthesized note only when user explicitly enabled Sound On
    if (soundEnabledRef.current && audioRef.current) {
      audioRef.current.noteOn(noteId, def.frequency);
    }

    // Subtle visual echo for the played note
    echoCounterRef.current += 1;
    setNoteEcho({id: echoCounterRef.current, label: def.note});
    if (echoTimerRef.current) window.clearTimeout(echoTimerRef.current);
    echoTimerRef.current = window.setTimeout(() => {
      setNoteEcho(null);
    }, 950);

    // Track original musical sequence without timing penalties
    if (!unlockedRef.current) {
      const step = matchedStepRef.current;
      if (noteId === TARGET_MELODY_SEQUENCE[step]) {
        const nextStep = step + 1;
        matchedStepRef.current = nextStep;
        setMatchedStep(nextStep);
        if (nextStep >= TARGET_MELODY_SEQUENCE.length) {
          unlockedRef.current = true;
          setUnlocked(true);
        }
      } else {
        const restartStep = noteId === TARGET_MELODY_SEQUENCE[0] ? 1 : 0;
        matchedStepRef.current = restartStep;
        setMatchedStep(restartStep);
      }
    }
  }, []);

  const triggerNoteUp = useCallback((noteId: string, sourceId: string) => {
    const sources = activeSourcesRef.current.get(noteId);
    if (!sources) return;
    sources.delete(sourceId);
    if (sources.size === 0) {
      activeSourcesRef.current.delete(noteId);
      setPressedNotes((prev) => {
        if (!prev[noteId]) return prev;
        const next = {...prev};
        delete next[noteId];
        return next;
      });
      audioRef.current?.noteOff(noteId);
    }
  }, []);

  // Physical keyboard input (only while piano is open and magic panel is closed)
  useEffect(() => {
    if (!isOpen || isMagicOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (
        isEditableElement(e.target) ||
        isEditableElement(document.activeElement)
      ) {
        return;
      }

      const mapped = KEY_BY_SHORTCUT[e.key.toLowerCase()];
      if (!mapped) return;

      e.preventDefault();
      triggerNoteDown(mapped.note, `kbd:${e.key.toLowerCase()}`);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const mapped = KEY_BY_SHORTCUT[e.key.toLowerCase()];
      if (!mapped) return;
      triggerNoteUp(mapped.note, `kbd:${e.key.toLowerCase()}`);
    };

    const onBlur = () => {
      releaseAllKeysAndAudio();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      releaseAllKeysAndAudio();
    };
  }, [
    isMagicOpen,
    isOpen,
    onClose,
    releaseAllKeysAndAudio,
    triggerNoteDown,
    triggerNoteUp,
  ]);

  const handleToggleSoundClick = async () => {
    const next = !soundEnabled;
    if (audioRef.current) {
      await audioRef.current.setEnabled(next);
    }
    onToggleSound(next);
  };

  const handleAdvanceClue = () => {
    setRevealedClues((prev) =>
      prev >= PIANO_CLUES.length ? 0 : prev + 1,
    );
  };

  const handleOpenMagic = () => {
    releaseAllKeysAndAudio();
    setHasOpenedMagic(true);
    setIsMagicOpen(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="piano-chamber-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: prefersReducedMotion ? 0.1 : 0.28}}
          style={{backgroundColor: palette.backdropBg}}
          className="fixed inset-0 z-[72] flex items-center justify-center p-3 sm:p-6 backdrop-blur-[6px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Brief opening tiny musical note accent */}
          <AnimatePresence>
            {showOpeningWhisper && (
              <motion.div
                key="piano-opening-note"
                initial={{opacity: 0, y: 12, scale: 0.8}}
                animate={{opacity: 1, y: -24, scale: 1.05}}
                exit={{opacity: 0, y: -40, scale: 0.9}}
                transition={{duration: 0.55, ease: [0.22, 1, 0.36, 1]}}
                style={{color: palette.accentText}}
                className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[74]"
                aria-hidden="true"
              >
                <Music className="w-7 h-7" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Miniature Piano Chamber */}
          <motion.div
            key={`piano-chamber-panel-${attemptId}`}
            data-piano-dialog="true"
            role="dialog"
            aria-modal="true"
            aria-labelledby="piano-chamber-title"
            initial={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.93, y: 14}
            }
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.96, y: 10}
            }
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              background: palette.panelBg,
              borderColor: palette.panelBorder,
              boxShadow: palette.panelShadow,
            }}
            className="relative w-full max-w-[700px] rounded-[12px] border p-4 sm:p-7 space-y-5 overflow-hidden"
          >
            {/* Header & Supporting Controls */}
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0}}
              animate={{opacity: 1}}
              transition={{delay: prefersReducedMotion ? 0 : 0.12, duration: 0.3}}
              className="flex items-start justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <p
                  id="piano-chamber-title"
                  style={{color: palette.kickerText}}
                  className="text-[11px] sm:text-[12px] uppercase tracking-[0.2em] font-semibold"
                >
                  A LITTLE DETOUR INTO MUSIC
                </p>
                <p
                  style={{color: palette.subtitleText}}
                  className="font-serif italic text-[1.2rem] sm:text-[1.4rem] leading-snug"
                >
                  Go on. Press something.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void handleToggleSoundClick()}
                  aria-pressed={soundEnabled}
                  style={{
                    backgroundColor: soundEnabled
                      ? palette.controlActiveBg
                      : palette.controlBg,
                    borderColor: soundEnabled
                      ? palette.controlActiveBorder
                      : palette.controlBorder,
                    color: soundEnabled
                      ? palette.controlActiveText
                      : palette.controlText,
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-[7px] border text-[12px] font-semibold tracking-[0.04em] cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close piano"
                  style={{
                    backgroundColor: palette.controlBg,
                    borderColor: palette.controlBorder,
                    color: palette.controlText,
                  }}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[7px] border cursor-pointer transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* Subtle status strip: live note feedback & silent 7-note progress */}
            <div className="flex items-center justify-between gap-3 min-h-[22px]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {TARGET_MELODY_SEQUENCE.map((_, idx) => {
                  const filled = unlocked || idx < matchedStep;
                  return (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: filled
                          ? palette.progressDotFilled
                          : palette.progressDotEmpty,
                      }}
                      className="w-2 h-2 rounded-full transition-colors duration-200"
                    />
                  );
                })}
              </div>

              <div
                aria-live="polite"
                style={{color: palette.notePulseColor}}
                className="text-[12.5px] font-medium tracking-[0.06em] min-h-[20px] flex items-center"
              >
                {noteEcho ? (
                  <span key={noteEcho.id} className="inline-flex items-center gap-1">
                    <Music className="w-3 h-3" aria-hidden="true" />
                    <span>{noteEcho.label}</span>
                  </span>
                ) : (
                  <span style={{color: palette.mutedText}} className="opacity-75">
                    {soundEnabled ? 'Keys A–K · Z for lower G' : 'Enable sound to hear notes'}
                  </span>
                )}
              </div>
            </div>

            {/* Piano Keyboard Bed (Primary Visual Focal Point) */}
            <div
              style={{
                backgroundColor: palette.bedBg,
                borderColor: palette.bedBorder,
              }}
              className="rounded-[10px] border p-2 sm:p-3 shadow-inner"
            >
              <div
                role="group"
                aria-label="Interactive miniature piano keyboard"
                className="relative h-[162px] sm:h-[192px] w-full select-none touch-manipulation"
              >
                {/* White Keys (11 keys: G3..C5) */}
                <div className="flex h-full w-full gap-[2px] sm:gap-[3px]">
                  {WHITE_KEYS.map((key) => {
                    const isDown = Boolean(pressedNotes[key.note]);
                    const ptrSource = `ptr:${key.note}`;

                    return (
                      <button
                        key={key.note}
                        type="button"
                        aria-label={`Play ${key.note}${key.shortcut ? ` (key ${key.shortcut})` : ''}`}
                        aria-pressed={isDown}
                        onPointerDown={(e) => {
                          e.preventDefault();
                          triggerNoteDown(key.note, ptrSource);
                        }}
                        onPointerUp={() => triggerNoteUp(key.note, ptrSource)}
                        onPointerLeave={() => triggerNoteUp(key.note, ptrSource)}
                        onPointerCancel={() => triggerNoteUp(key.note, ptrSource)}
                        onKeyDown={(e) => {
                          if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                            e.preventDefault();
                            triggerNoteDown(key.note, `focus:${key.note}`);
                          }
                        }}
                        onKeyUp={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            triggerNoteUp(key.note, `focus:${key.note}`);
                          }
                        }}
                        style={{
                          background: isDown
                            ? palette.whiteKeyPressedBg
                            : palette.whiteKeyBg,
                          borderColor: palette.whiteKeyBorder,
                          color: palette.whiteKeyText,
                          boxShadow: isDown ? 'none' : palette.whiteKeyShadow,
                          transform: isDown
                            ? 'translateY(3px)'
                            : 'translateY(0px)',
                        }}
                        className="relative flex-1 h-full rounded-b-[6px] rounded-t-[3px] border flex flex-col items-center justify-end pb-2 sm:pb-2.5 cursor-pointer transition-transform duration-75 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                      >
                        <span className="text-[10.5px] sm:text-[11.5px] font-semibold leading-none">
                          {key.label}
                        </span>
                        {key.shortcut && (
                          <span className="mt-1 text-[9px] sm:text-[10px] opacity-60 leading-none font-medium">
                            {key.shortcut}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Black Keys (7 accidentals positioned accurately along key seams) */}
                {BLACK_KEYS.map((key) => {
                  const isDown = Boolean(pressedNotes[key.note]);
                  const ptrSource = `ptr:${key.note}`;
                  const leftPct = (key.whiteIndex / WHITE_KEYS.length) * 100;

                  return (
                    <button
                      key={key.note}
                      type="button"
                      aria-label={`Play ${key.note}${key.shortcut ? ` (key ${key.shortcut})` : ''}`}
                      aria-pressed={isDown}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        triggerNoteDown(key.note, ptrSource);
                      }}
                      onPointerUp={(e) => {
                        e.stopPropagation();
                        triggerNoteUp(key.note, ptrSource);
                      }}
                      onPointerLeave={() => triggerNoteUp(key.note, ptrSource)}
                      onPointerCancel={() => triggerNoteUp(key.note, ptrSource)}
                      onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                          e.preventDefault();
                          triggerNoteDown(key.note, `focus:${key.note}`);
                        }
                      }}
                      onKeyUp={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          triggerNoteUp(key.note, `focus:${key.note}`);
                        }
                      }}
                      style={{
                        left: `${leftPct}%`,
                        width: '6.2%',
                        minWidth: '21px',
                        background: isDown
                          ? palette.blackKeyPressedBg
                          : palette.blackKeyBg,
                        borderColor: palette.blackKeyBorder,
                        color: palette.blackKeyText,
                        transform: isDown
                          ? 'translateX(-50%) translateY(2px)'
                          : 'translateX(-50%) translateY(0px)',
                      }}
                      className="absolute top-0 z-10 h-[59%] rounded-b-[5px] rounded-t-[2px] border shadow-md flex flex-col items-center justify-end pb-1.5 cursor-pointer transition-transform duration-75 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                    >
                      {key.shortcut && (
                        <span className="text-[9px] sm:text-[9.5px] opacity-75 leading-none font-medium">
                          {key.shortcut}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Revealed Hidden Message (Persists calmly while visitor keeps playing) */}
            <AnimatePresence>
              {unlocked && (
                <motion.div
                  key="piano-unlocked-message"
                  initial={
                    prefersReducedMotion
                      ? {opacity: 0}
                      : {opacity: 0, y: 10}
                  }
                  animate={{opacity: 1, y: 0}}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.14,
                    duration: prefersReducedMotion ? 0.12 : 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    background: palette.discoveryBg,
                    borderColor: palette.discoveryBorder,
                  }}
                  className="rounded-[8px] border px-4 py-3.5 sm:px-5 sm:py-4 flex items-center gap-3"
                  aria-live="polite"
                >
                  <Music
                    style={{color: palette.discoverySub}}
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p
                    style={{color: palette.discoveryQuote}}
                    className="font-serif italic text-[1.22rem] sm:text-[1.4rem] leading-snug font-semibold"
                  >
                    &ldquo;Not everything needs an algorithm.&rdquo;
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Utility Row: "✨ Sprinkle Some Magic" + Optional Clues */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
              <button
                type="button"
                onClick={handleOpenMagic}
                onMouseEnter={() => prefetchChunk(loadBellaCiaoMagicPanel)}
                onFocus={() => prefetchChunk(loadBellaCiaoMagicPanel)}
                style={{
                  backgroundColor: palette.controlBg,
                  borderColor: palette.accentText,
                  color: palette.accentText,
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-[7px] border text-[12.5px] font-semibold cursor-pointer transition-all hover:brightness-95 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>✨ Sprinkle Some Magic</span>
              </button>

              <button
                type="button"
                onClick={handleAdvanceClue}
                style={{
                  backgroundColor: palette.controlBg,
                  borderColor: palette.controlBorder,
                  color: palette.controlText,
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-[7px] border text-[12px] font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {revealedClues === 0
                    ? 'Need a clue?'
                    : revealedClues < PIANO_CLUES.length
                      ? `Another clue (${revealedClues}/${PIANO_CLUES.length})`
                      : 'Hide clues'}
                </span>
              </button>
            </div>

            {revealedClues > 0 && (
              <div
                style={{
                  backgroundColor: palette.clueBg,
                  borderColor: palette.clueBorder,
                  color: palette.subtitleText,
                }}
                className="rounded-[6px] border px-3 py-2 text-[12.5px] sm:text-[13px] italic leading-snug"
              >
                {PIANO_CLUES[revealedClues - 1]}
              </div>
            )}

            {/* Dedicated "✨ Sprinkle Some Magic" Overlay Panel (Bella Ciao · 30s) */}
            {(hasOpenedMagic || isMagicOpen) && (
              <SafeLazyOverlay
                resetKey={magicRetryNonce}
                onError={() => {
                  setIsMagicOpen(false);
                  setHasOpenedMagic(false);
                  resetMagicRetry();
                }}
              >
                <LazyBellaCiaoMagicPanel
                  isOpen={isMagicOpen}
                  onClose={() => setIsMagicOpen(false)}
                />
              </SafeLazyOverlay>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
