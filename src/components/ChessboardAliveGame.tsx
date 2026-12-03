import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowUpDown,
  PlusCircle,
  RotateCcw,
  Sparkles,
  Undo2,
  X,
} from 'lucide-react';
import {Chess, Color, Move, PieceSymbol, Square} from 'chess.js';
import {useTheme} from '../context/ThemeContext';
import {CHESS_THEME_PALETTES} from '../chess/chessThemes';
import {PIECE_NAMES, pickComputerMove} from '../chess/chessBot';
import {ChessPieceSvg} from './ChessPieceSvg';

interface ChessboardAliveGameProps {
  isOpen: boolean;
  onClose: () => void;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'] as const;
const PROMOTION_PIECES: PieceSymbol[] = ['q', 'r', 'b', 'n'];

interface PromotionState {
  from: Square;
  to: Square;
}

interface MoveAnimationMeta {
  from: Square;
  to: Square;
  key: number;
  isCapture: boolean;
}

function getSquareCoords(square: Square, flipped: boolean) {
  const fileIdx = FILES.indexOf(square[0] as (typeof FILES)[number]);
  const rankIdx = RANKS.indexOf(square[1] as (typeof RANKS)[number]);
  return {
    col: flipped ? 7 - fileIdx : fileIdx,
    row: flipped ? 7 - rankIdx : rankIdx,
  };
}

export function ChessboardAliveGame({
  isOpen,
  onClose,
}: ChessboardAliveGameProps) {
  const {theme} = useTheme();
  const palette = CHESS_THEME_PALETTES[theme] ?? CHESS_THEME_PALETTES.lavender;

  const gameRef = useRef<Chess>(new Chess());
  const botTimerRef = useRef<number>(0);
  const discoveryTimerRef = useRef<number>(0);
  const squareRefs = useRef<Partial<Record<Square, HTMLButtonElement | null>>>(
    {},
  );
  const prevVisitorCountRef = useRef<number>(0);

  const [fen, setFen] = useState<string>(() => gameRef.current.fen());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [promotionPending, setPromotionPending] =
    useState<PromotionState | null>(null);
  const [lastMoveAnim, setLastMoveAnim] = useState<MoveAnimationMeta | null>(
    null,
  );
  const [discoverySoftening, setDiscoverySoftening] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Lock page scroll smoothly while game overlay is open without shifting layout
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Cleanup timers on unmount or close
  useEffect(() => {
    return () => {
      if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
      if (discoveryTimerRef.current)
        window.clearTimeout(discoveryTimerRef.current);
    };
  }, []);

  // Close cleanly on Escape key (unless promotion picker is open, in which case cancel promotion)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (promotionPending) {
          e.preventDefault();
          setPromotionPending(null);
          return;
        }
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, promotionPending]);

  // Derived authoritative game snapshot directly from chess.js
  const snapshot = useMemo(() => {
    // Reading `fen` keeps memo cleanly reactive to every engine mutation
    void fen;
    const g = gameRef.current;
    const history = g.history({verbose: true});
    const visitorMoves = history.filter((m) => m.color === 'w').length;
    const turn = g.turn();
    const inCheck = g.isCheck();
    const isCheckmate = g.isCheckmate();
    const isStalemate = g.isStalemate();
    const isDraw = g.isDraw();
    const isGameOver = g.isGameOver();

    // Find king square when in check
    let checkedKingSquare: Square | null = null;
    if (inCheck) {
      const boardRows = g.board();
      for (const row of boardRows) {
        for (const cell of row) {
          if (cell && cell.type === 'k' && cell.color === turn) {
            checkedKingSquare = cell.square;
          }
        }
      }
    }

    const lastHistoryMove =
      history.length > 0 ? history[history.length - 1] : null;

    return {
      board: g.board(),
      history,
      visitorMoves,
      turn,
      inCheck,
      isCheckmate,
      isStalemate,
      isDraw,
      isGameOver,
      checkedKingSquare,
      lastHistoryMove,
    };
  }, [fen]);

  // Compute legal moves for currently selected square directly from chess.js
  const legalMovesByTarget = useMemo(() => {
    void fen;
    const map = new Map<Square, Move[]>();
    if (!selectedSquare) return map;
    const moves = gameRef.current.moves({
      verbose: true,
      square: selectedSquare,
    });
    for (const m of moves) {
      const existing = map.get(m.to);
      if (existing) {
        existing.push(m);
      } else {
        map.set(m.to, [m]);
      }
    }
    return map;
  }, [fen, selectedSquare]);

  // Trigger subtle board-softening pulse when visitor crosses into 3 completed legal moves
  useEffect(() => {
    const prev = prevVisitorCountRef.current;
    const curr = snapshot.visitorMoves;
    prevVisitorCountRef.current = curr;

    if (prev < 3 && curr >= 3) {
      if (discoveryTimerRef.current)
        window.clearTimeout(discoveryTimerRef.current);
      if (!prefersReducedMotion) {
        setDiscoverySoftening(true);
        discoveryTimerRef.current = window.setTimeout(() => {
          setDiscoverySoftening(false);
        }, 1250);
      }
    } else if (curr < 3) {
      setDiscoverySoftening(false);
    }
  }, [prefersReducedMotion, snapshot.visitorMoves]);

  const scheduleBotTurn = useCallback(() => {
    if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    const g = gameRef.current;
    if (g.isGameOver() || g.turn() !== 'b') {
      setIsBotThinking(false);
      return;
    }

    setIsBotThinking(true);
    const currentFen = g.fen();
    const delayMs = prefersReducedMotion ? 140 : 460;

    botTimerRef.current = window.setTimeout(() => {
      // Ensure engine hasn't been reset/undone before committing bot move
      if (gameRef.current.fen() !== currentFen || gameRef.current.isGameOver()) {
        setIsBotThinking(false);
        return;
      }
      const chosen = pickComputerMove(currentFen);
      if (chosen) {
        const committed = gameRef.current.move({
          from: chosen.from,
          to: chosen.to,
          promotion: chosen.promotion,
        });
        setFen(gameRef.current.fen());
        setLastMoveAnim((prev) => ({
          from: committed.from,
          to: committed.to,
          key: (prev?.key ?? 0) + 1,
          isCapture: committed.isCapture(),
        }));
      }
      setIsBotThinking(false);
    }, delayMs);
  }, [prefersReducedMotion]);

  const commitVisitorMove = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol) => {
      try {
        const committed = gameRef.current.move({
          from,
          to,
          promotion,
        });
        setSelectedSquare(null);
        setPromotionPending(null);
        setFen(gameRef.current.fen());
        setLastMoveAnim((prev) => ({
          from: committed.from,
          to: committed.to,
          key: (prev?.key ?? 0) + 1,
          isCapture: committed.isCapture(),
        }));

        if (!gameRef.current.isGameOver() && gameRef.current.turn() === 'b') {
          scheduleBotTurn();
        }
      } catch {
        // Engine rejected illegal move safely
        setSelectedSquare(null);
        setPromotionPending(null);
      }
    },
    [scheduleBotTurn],
  );

  const handleSquareClick = useCallback(
    (square: Square) => {
      if (snapshot.isGameOver || isBotThinking || promotionPending) return;
      if (snapshot.turn !== 'w') return;

      const pieceOnSquare = gameRef.current.get(square);

      // If a piece is already selected, inspect whether `square` is a legal destination
      if (selectedSquare) {
        if (square === selectedSquare) {
          setSelectedSquare(null);
          return;
        }

        const candidateMoves = legalMovesByTarget.get(square);
        if (candidateMoves && candidateMoves.length > 0) {
          // If pawn promotion options exist, ask visitor to select piece
          if (candidateMoves.some((m) => m.isPromotion())) {
            setPromotionPending({from: selectedSquare, to: square});
            return;
          }
          commitVisitorMove(selectedSquare, square);
          return;
        }

        // Clicking another friendly white piece switches selection cleanly
        if (pieceOnSquare && pieceOnSquare.color === 'w') {
          setSelectedSquare(square);
          return;
        }

        // Clicking an empty or illegal target clears selection
        setSelectedSquare(null);
        return;
      }

      // Fresh selection: only allow selecting visitor's white pieces
      if (pieceOnSquare && pieceOnSquare.color === 'w') {
        setSelectedSquare(square);
      }
    },
    [
      commitVisitorMove,
      isBotThinking,
      legalMovesByTarget,
      promotionPending,
      selectedSquare,
      snapshot.isGameOver,
      snapshot.turn,
    ],
  );

  const handleUndo = useCallback(() => {
    if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    setIsBotThinking(false);
    setPromotionPending(null);
    setSelectedSquare(null);

    const g = gameRef.current;
    const hist = g.history({verbose: true});
    if (hist.length === 0) return;

    // Undo bot's reply + visitor's move so control returns cleanly to White
    if (g.turn() === 'w' && hist.length >= 2) {
      g.undo();
      g.undo();
    } else {
      g.undo();
    }

    setLastMoveAnim(null);
    setFen(g.fen());
  }, []);

  const handleRestart = useCallback(() => {
    if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    if (discoveryTimerRef.current) window.clearTimeout(discoveryTimerRef.current);
    gameRef.current.reset();
    prevVisitorCountRef.current = 0;
    setIsBotThinking(false);
    setPromotionPending(null);
    setSelectedSquare(null);
    setDiscoverySoftening(false);
    setLastMoveAnim(null);
    setFen(gameRef.current.fen());
  }, []);

  const handleSquareKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, square: Square) => {
      const fileIdx = FILES.indexOf(square[0] as (typeof FILES)[number]);
      const rankIdx = RANKS.indexOf(square[1] as (typeof RANKS)[number]);
      let nextFile = fileIdx;
      let nextRank = rankIdx;
      const step = flipped ? -1 : 1;

      if (e.key === 'ArrowRight') nextFile += step;
      else if (e.key === 'ArrowLeft') nextFile -= step;
      else if (e.key === 'ArrowDown') nextRank += step;
      else if (e.key === 'ArrowUp') nextRank -= step;
      else return;

      if (nextFile >= 0 && nextFile < 8 && nextRank >= 0 && nextRank < 8) {
        e.preventDefault();
        const nextSq = `${FILES[nextFile]}${RANKS[nextRank]}` as Square;
        squareRefs.current[nextSq]?.focus();
      }
    },
    [flipped],
  );

  // Ordered display rows and columns according to board orientation
  const displayRanks = flipped ? [...RANKS].reverse() : [...RANKS];
  const displayFiles = flipped ? [...FILES].reverse() : [...FILES];

  const discoveryUnlocked = snapshot.visitorMoves >= 3;

  // Determine clear non-color-only game status string
  let statusHeading = 'White to move';
  let statusDetail = 'Select a white piece to begin.';
  if (snapshot.isCheckmate) {
    const winner = snapshot.turn === 'w' ? 'Black' : 'White';
    statusHeading = 'Checkmate.';
    statusDetail = `${winner} wins the game.`;
  } else if (snapshot.isStalemate) {
    statusHeading = 'Stalemate.';
    statusDetail = 'No legal moves remain — drawn position.';
  } else if (snapshot.isDraw) {
    statusHeading = 'A draw.';
    if (gameRef.current.isInsufficientMaterial()) {
      statusDetail = 'Insufficient material to checkmate.';
    } else if (gameRef.current.isThreefoldRepetition()) {
      statusDetail = 'Drawn by threefold repetition.';
    } else {
      statusDetail = 'Game drawn by standard rules.';
    }
  } else if (isBotThinking) {
    statusHeading = 'Thinking…';
    statusDetail = 'Black is choosing a legal response.';
  } else if (snapshot.inCheck) {
    statusHeading = 'Check';
    statusDetail = `${snapshot.turn === 'w' ? 'White' : 'Black'} king is under attack.`;
  } else if (snapshot.visitorMoves > 0) {
    statusHeading = 'White to move';
    statusDetail = `Last move: ${snapshot.lastHistoryMove?.san ?? ''}`;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="chessboard-alive-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: prefersReducedMotion ? 0.08 : 0.24}}
          onClick={(e) => {
            if (e.target === e.currentTarget && !promotionPending) {
              onClose();
            }
          }}
          className="fixed inset-0 z-[80] overflow-y-auto px-3 sm:px-6 py-4 sm:py-8 flex items-start md:items-center justify-center backdrop-blur-md"
          style={{
            backgroundColor:
              theme === 'midnight-ocean'
                ? 'rgba(4, 8, 28, 0.86)'
                : theme === 'minty-pop'
                  ? 'rgba(30, 56, 48, 0.56)'
                  : 'rgba(40, 26, 56, 0.62)',
          }}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, y: 18, scale: 0.94}
            }
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, y: 10, scale: 0.96}
            }
            transition={{
              duration: prefersReducedMotion ? 0.08 : 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              backgroundColor: palette.panelBg,
              borderColor: palette.panelBorder,
              color: palette.textPrimary,
              boxShadow: palette.frameShadow,
            }}
            className="relative w-full max-w-[920px] rounded-[12px] border p-4 sm:p-6 lg:p-8 my-auto"
          >
            {/* Header Bar */}
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: -4}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: prefersReducedMotion ? 0.05 : 0.28,
                delay: prefersReducedMotion ? 0 : 0.08,
              }}
              className={`flex items-start justify-between gap-4 pb-4 border-b transition-opacity duration-500 ${
                discoverySoftening ? 'opacity-70' : 'opacity-100'
              }`}
              style={{borderColor: palette.panelBorder}}
            >
              <div>
                <p
                  style={{color: palette.accentText}}
                  className="text-[11.5px] sm:text-[12px] uppercase tracking-[0.2em] font-semibold flex items-center gap-2"
                >
                  <span aria-hidden="true">♞</span>
                  <span>A Little Game of Strategy</span>
                </p>
                <h2
                  id="chessboard-alive-title"
                  className="mt-1 font-serif text-[1.65rem] sm:text-[2.05rem] leading-tight font-semibold"
                >
                  Chessboard Is Alive
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Chessboard Is Alive and return to portfolio"
                style={{
                  backgroundColor: palette.secondaryBtnBg,
                  borderColor: palette.secondaryBtnBorder,
                  color: palette.secondaryBtnText,
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border text-[13px] font-medium cursor-pointer transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </motion.div>

            {/* Responsive Central Stage: Board + Compact Info & Controls */}
            <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left / Center: 8x8 Chessboard */}
              <motion.div
                initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.96}}
                animate={{opacity: 1, scale: 1}}
                transition={{
                  duration: prefersReducedMotion ? 0.06 : 0.36,
                  delay: prefersReducedMotion ? 0 : 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="lg:col-span-7 flex flex-col items-center"
              >
                <div
                  style={{
                    backgroundColor: palette.frameBg,
                    borderColor: palette.frameBorder,
                    boxShadow: palette.frameShadow,
                  }}
                  className="relative w-full max-w-[min(92vw,460px)] rounded-[10px] border p-2.5 sm:p-3.5 select-none"
                >
                  {/* 8x8 Grid */}
                  <div
                    role="grid"
                    aria-label="Interactive 8 by 8 chessboard"
                    className="relative grid grid-cols-8 aspect-square w-full overflow-hidden rounded-[6px] border"
                    style={{borderColor: palette.frameBorder}}
                  >
                    {displayRanks.map((rank, rIdx) =>
                      displayFiles.map((file, cIdx) => {
                        const square = `${file}${rank}` as Square;
                        const fileNum = FILES.indexOf(file);
                        // Standard chess: a1 (0 + 1 = 1 odd) is dark; a8 (0 + 8 = 8 even) & h1 (7 + 1 = 8 even) are light
                        const isLight = (fileNum + parseInt(rank, 10)) % 2 === 0;

                        const piece = gameRef.current.get(square);
                        const isSelected = selectedSquare === square;
                        const legalTargets = legalMovesByTarget.get(square);
                        const isLegalMove = Boolean(
                          legalTargets && legalTargets.length > 0,
                        );
                        const isCaptureTarget = Boolean(
                          isLegalMove &&
                            legalTargets?.some((m) => m.isCapture()),
                        );
                        const isLastFrom =
                          snapshot.lastHistoryMove?.from === square;
                        const isLastTo =
                          snapshot.lastHistoryMove?.to === square;
                        const isCheckedKing =
                          snapshot.checkedKingSquare === square;

                        // Determine piece glide offset when this square is the destination of last move
                        let glideInitial: {x: string; y: string} | false = false;
                        if (
                          !prefersReducedMotion &&
                          lastMoveAnim &&
                          lastMoveAnim.to === square &&
                          piece
                        ) {
                          const fromCoords = getSquareCoords(
                            lastMoveAnim.from,
                            flipped,
                          );
                          const toCoords = getSquareCoords(
                            lastMoveAnim.to,
                            flipped,
                          );
                          glideInitial = {
                            x: `${(fromCoords.col - toCoords.col) * 100}%`,
                            y: `${(fromCoords.row - toCoords.row) * 100}%`,
                          };
                        }

                        const pieceDescription = piece
                          ? `${piece.color === 'w' ? 'White' : 'Black'} ${PIECE_NAMES[piece.type]}`
                          : 'empty';
                        const moveHint = isCaptureTarget
                          ? ', legal capture'
                          : isLegalMove
                            ? ', legal move'
                            : '';
                        const checkHint = isCheckedKing ? ', in check' : '';

                        return (
                          <button
                            key={square}
                            ref={(el) => {
                              squareRefs.current[square] = el;
                            }}
                            type="button"
                            role="gridcell"
                            aria-label={`${square}, ${pieceDescription}${isSelected ? ', selected' : ''}${moveHint}${checkHint}`}
                            aria-pressed={isSelected}
                            onClick={() => handleSquareClick(square)}
                            onKeyDown={(e) => handleSquareKeyDown(e, square)}
                            style={{
                              backgroundColor: isLight
                                ? palette.lightSquare
                                : palette.darkSquare,
                            }}
                            className="relative w-full h-full aspect-square flex items-center justify-center p-[6%] cursor-pointer focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                          >
                            {/* Subtle Last Move Tint */}
                            {(isLastFrom || isLastTo) && (
                              <span
                                aria-hidden="true"
                                style={{backgroundColor: palette.lastMoveOverlay}}
                                className="pointer-events-none absolute inset-0"
                              />
                            )}

                            {/* Subtle Capture Impact Ripple */}
                            {!prefersReducedMotion &&
                              isLastTo &&
                              lastMoveAnim?.isCapture && (
                                <motion.span
                                  key={`capture-ripple-${lastMoveAnim.key}`}
                                  aria-hidden="true"
                                  initial={{scale: 0.45, opacity: 0.75}}
                                  animate={{scale: 1.05, opacity: 0}}
                                  transition={{duration: 0.36, ease: 'easeOut'}}
                                  style={{borderColor: palette.captureRing}}
                                  className="pointer-events-none absolute inset-[8%] rounded-full border-2"
                                />
                              )}

                            {/* King in Check Radial Glow */}
                            {isCheckedKing && (
                              <span
                                aria-hidden="true"
                                style={{
                                  background: `radial-gradient(circle, ${palette.checkGlow} 12%, transparent 72%)`,
                                  boxShadow: `inset 0 0 0 2px ${palette.captureRing}`,
                                }}
                                className="pointer-events-none absolute inset-0"
                              />
                            )}

                            {/* Selected Square Highlight */}
                            {isSelected && (
                              <span
                                aria-hidden="true"
                                style={{
                                  backgroundColor: palette.selectedSquare,
                                  boxShadow: `inset 0 0 0 2.5px ${palette.selectedRing}`,
                                }}
                                className="pointer-events-none absolute inset-0 z-10"
                              />
                            )}

                            {/* Subtle Rank & File Edge Coordinates */}
                            {cIdx === 0 && (
                              <span
                                aria-hidden="true"
                                style={{
                                  color: isLight
                                    ? palette.coordText
                                    : theme === 'midnight-ocean'
                                      ? '#C2D3FF'
                                      : '#FFFDFC',
                                }}
                                className="pointer-events-none absolute top-0.5 left-1 text-[9px] sm:text-[10px] font-semibold leading-none opacity-75 tabular-nums"
                              >
                                {rank}
                              </span>
                            )}
                            {rIdx === 7 && (
                              <span
                                aria-hidden="true"
                                style={{
                                  color: isLight
                                    ? palette.coordText
                                    : theme === 'midnight-ocean'
                                      ? '#C2D3FF'
                                      : '#FFFDFC',
                                }}
                                className="pointer-events-none absolute bottom-0.5 right-1 text-[9px] sm:text-[10px] font-semibold leading-none opacity-75"
                              >
                                {file}
                              </span>
                            )}

                            {/* Chess Piece with Smooth Compositor Glide */}
                            {piece && (
                              <motion.div
                                key={
                                  lastMoveAnim && lastMoveAnim.to === square
                                    ? `glide-${square}-${lastMoveAnim.key}`
                                    : `piece-${square}-${piece.color}-${piece.type}`
                                }
                                initial={glideInitial}
                                animate={{x: 0, y: 0}}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.19,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none"
                              >
                                <ChessPieceSvg
                                  type={piece.type}
                                  color={piece.color}
                                  palette={palette}
                                />
                              </motion.div>
                            )}

                            {/* Empty Legal Move Dot */}
                            {isLegalMove && !isCaptureTarget && (
                              <span
                                aria-hidden="true"
                                style={{backgroundColor: palette.legalDot}}
                                className="pointer-events-none relative z-20 w-[26%] h-[26%] rounded-full transition-transform duration-150"
                              />
                            )}

                            {/* Legal Capture Ring + Corner Marker (non-hue-only shape distinction) */}
                            {isCaptureTarget && (
                              <span
                                aria-hidden="true"
                                style={{borderColor: palette.captureRing}}
                                className="pointer-events-none absolute inset-[6%] z-20 rounded-full border-[2.5px] opacity-90"
                              />
                            )}
                          </button>
                        );
                      }),
                    )}

                    {/* Pawn Promotion Choice Overlay */}
                    {promotionPending && (
                      <div
                        role="dialog"
                        aria-label="Choose pawn promotion piece"
                        className="absolute inset-0 z-30 flex items-center justify-center p-4 backdrop-blur-[3px]"
                        style={{
                          backgroundColor:
                            theme === 'midnight-ocean'
                              ? 'rgba(8, 13, 43, 0.78)'
                              : 'rgba(244, 236, 250, 0.78)',
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: palette.panelBg,
                            borderColor: palette.panelBorder,
                            boxShadow: palette.frameShadow,
                          }}
                          className="w-full max-w-[300px] rounded-[10px] border p-4 text-center space-y-3"
                        >
                          <p className="font-serif text-lg font-semibold">
                            Promote Pawn
                          </p>
                          <div className="grid grid-cols-4 gap-2">
                            {PROMOTION_PIECES.map((promoType) => (
                              <button
                                key={promoType}
                                type="button"
                                onClick={() =>
                                  commitVisitorMove(
                                    promotionPending.from,
                                    promotionPending.to,
                                    promoType,
                                  )
                                }
                                aria-label={`Promote to ${PIECE_NAMES[promoType]}`}
                                style={{
                                  backgroundColor: palette.secondaryBtnBg,
                                  borderColor: palette.secondaryBtnBorder,
                                }}
                                className="aspect-square rounded-[6px] border p-1.5 flex flex-col items-center justify-center cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2"
                              >
                                <ChessPieceSvg
                                  type={promoType}
                                  color={'w' as Color}
                                  palette={palette}
                                />
                              </button>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setPromotionPending(null)}
                            style={{color: palette.textSecondary}}
                            className="text-xs underline underline-offset-4 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Right / Bottom: Compact Status, Controls & Discovery Message */}
              <motion.div
                initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                transition={{
                  duration: prefersReducedMotion ? 0.06 : 0.32,
                  delay: prefersReducedMotion ? 0 : 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="lg:col-span-5 flex flex-col gap-4"
              >
                {/* Status + Move Progress */}
                <div
                  style={{
                    borderColor: palette.panelBorder,
                    backgroundColor: palette.secondaryBtnBg,
                  }}
                  className={`rounded-[8px] border p-4 space-y-2 transition-opacity duration-500 ${
                    discoverySoftening ? 'opacity-75' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-[1.35rem] font-semibold leading-none">
                      {statusHeading}
                    </span>

                    {snapshot.inCheck && !snapshot.isCheckmate ? (
                      <span
                        style={{
                          backgroundColor: palette.checkBadgeBg,
                          color: palette.checkBadgeText,
                        }}
                        className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold uppercase tracking-wider"
                      >
                        Check
                      </span>
                    ) : (
                      <span
                        style={{color: palette.textSecondary}}
                        className="text-[12.5px] font-medium tabular-nums"
                      >
                        Your moves: {snapshot.visitorMoves}
                      </span>
                    )}
                  </div>

                  <p
                    style={{color: palette.textSecondary}}
                    className="text-[13.5px] leading-snug"
                  >
                    {statusDetail}
                  </p>
                </div>

                {/* Discovery Message (Revealed after 3 completed legal visitor moves) */}
                <AnimatePresence>
                  {discoveryUnlocked && (
                    <motion.div
                      key="chess-discovery-message"
                      initial={
                        prefersReducedMotion
                          ? {opacity: 0}
                          : {opacity: 0, y: 12}
                      }
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: 6}}
                      transition={{
                        duration: prefersReducedMotion ? 0.12 : 0.65,
                        delay: prefersReducedMotion ? 0 : 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        background: palette.discoveryBg,
                        borderColor: palette.discoveryBorder,
                      }}
                      className="rounded-[8px] border p-4 sm:p-5 space-y-1.5"
                      aria-live="polite"
                    >
                      <div
                        style={{color: palette.discoverySub}}
                        className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Three moves completed</span>
                      </div>
                      <p
                        style={{color: palette.discoveryQuote}}
                        className="font-serif italic text-[1.45rem] sm:text-[1.6rem] leading-snug font-semibold"
                      >
                        &ldquo;You found another way to think.&rdquo;
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Controls (One-handed friendly on mobile, crisp on desktop) */}
                <div
                  className={`grid grid-cols-2 gap-2.5 transition-opacity duration-500 ${
                    discoverySoftening ? 'opacity-75' : 'opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={snapshot.history.length === 0}
                    style={{
                      backgroundColor: palette.secondaryBtnBg,
                      borderColor: palette.secondaryBtnBorder,
                      color: palette.secondaryBtnText,
                    }}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[6px] border text-[13.5px] font-medium cursor-pointer transition-opacity disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2"
                  >
                    <Undo2 className="w-4 h-4" />
                    <span>Undo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    style={{
                      backgroundColor: palette.secondaryBtnBg,
                      borderColor: palette.secondaryBtnBorder,
                      color: palette.secondaryBtnText,
                    }}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[6px] border text-[13.5px] font-medium cursor-pointer focus-visible:outline-2"
                  >
                    <ArrowUpDown className="w-4 h-4" />
                    <span>Flip Board</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    style={{
                      backgroundColor: palette.secondaryBtnBg,
                      borderColor: palette.secondaryBtnBorder,
                      color: palette.secondaryBtnText,
                    }}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[6px] border text-[13.5px] font-medium cursor-pointer transition-transform active:scale-[0.99] focus-visible:outline-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Restart</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    style={{
                      backgroundColor: palette.buttonBg,
                      color: palette.buttonText,
                    }}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[6px] text-[13.5px] font-semibold cursor-pointer transition-transform active:scale-[0.99] focus-visible:outline-2"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>New Game</span>
                  </button>
                </div>

                {/* Compact Recent Moves History (Clean unboxed tabular strip) */}
                <div
                  style={{borderColor: palette.panelBorder}}
                  className={`pt-2 border-t text-[12.5px] transition-opacity duration-500 ${
                    discoverySoftening ? 'opacity-65' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      style={{color: palette.textSecondary}}
                      className="uppercase tracking-[0.14em] text-[11px] font-semibold"
                    >
                      Move Record
                    </span>
                    <span
                      style={{color: palette.textSecondary}}
                      className="tabular-nums text-[11.5px]"
                    >
                      You (White) vs Bot (Black)
                    </span>
                  </div>

                  {snapshot.history.length === 0 ? (
                    <p
                      style={{color: palette.textSecondary}}
                      className="italic text-[13px] opacity-80"
                    >
                      White moves first.
                    </p>
                  ) : (
                    <div className="max-h-24 overflow-y-auto pr-1 flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
                      {Array.from({
                        length: Math.ceil(snapshot.history.length / 2),
                      }).map((_, turnIdx) => {
                        const wMove = snapshot.history[turnIdx * 2];
                        const bMove = snapshot.history[turnIdx * 2 + 1];
                        return (
                          <span
                            key={turnIdx}
                            style={{color: palette.textSecondary}}
                            className="inline-flex items-center gap-1"
                          >
                            <span className="opacity-65">{turnIdx + 1}.</span>
                            <span
                              style={{color: palette.textPrimary}}
                              className="font-medium"
                            >
                              {wMove?.san}
                            </span>
                            {bMove && <span>{bMove.san}</span>}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
