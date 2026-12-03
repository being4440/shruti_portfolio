import {Chess, Move, PieceSymbol} from 'chess.js';

const PIECE_VALUES: Record<PieceSymbol, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

export const PIECE_NAMES: Record<PieceSymbol, string> = {
  p: 'Pawn',
  n: 'Knight',
  b: 'Bishop',
  r: 'Rook',
  q: 'Queen',
  k: 'King',
};

const CENTER_SQUARES = new Set(['d4', 'e4', 'd5', 'e5']);
const EXTENDED_CENTER = new Set([
  'c3',
  'd3',
  'e3',
  'f3',
  'c4',
  'f4',
  'c5',
  'f5',
  'c6',
  'd6',
  'e6',
  'f6',
]);

/**
 * Lightweight, self-contained chess bot using chess.js as sole rules engine.
 * - Executes only legal moves.
 * - Prioritizes checkmates, favorable captures, promotions, center control.
 * - Performs a shallow 1-ply reply check to avoid obvious immediate blunders.
 */
export function pickComputerMove(fen: string): Move | null {
  const game = new Chess(fen);
  const legalMoves = game.moves({verbose: true});
  if (legalMoves.length === 0) return null;

  const botColor = game.turn();
  let bestScore = -Infinity;
  let candidates: Move[] = [];

  for (const move of legalMoves) {
    let score = 0;

    // Immediate tactical bonuses before opponent reply check
    if (move.captured) {
      score += PIECE_VALUES[move.captured] * 1.15 - PIECE_VALUES[move.piece] * 0.1;
    }
    if (move.promotion) {
      score += PIECE_VALUES[move.promotion] - PIECE_VALUES.p;
    }
    if (CENTER_SQUARES.has(move.to)) {
      score += 24;
    } else if (EXTENDED_CENTER.has(move.to)) {
      score += 10;
    }
    if (move.isKingsideCastle() || move.isQueensideCastle()) {
      score += 42;
    }

    // Play the candidate move on a clone to inspect checkmate, check, and opponent replies
    const sim = new Chess(fen);
    sim.move({
      from: move.from,
      to: move.to,
      promotion: move.promotion,
    });

    if (sim.isCheckmate()) {
      return move;
    }
    if (sim.isCheck()) {
      score += 38;
    }
    // Avoid giving away stalemate if ahead or unnecessary repetition
    if (sim.isStalemate() || sim.isDraw()) {
      score -= 120;
    }

    // Shallow 1-ply blunder check: see if human has an immediate crushing reply
    const replies = sim.moves({verbose: true});
    let worstReplyPenalty = 0;

    for (const reply of replies) {
      let threat = 0;
      if (reply.captured) {
        threat += PIECE_VALUES[reply.captured];
        // Slight discount if destination is defended (approximate via net loss)
        if (reply.to === move.to) {
          threat = Math.max(threat, PIECE_VALUES[move.piece] * 0.9);
        }
      }
      if (reply.promotion) {
        threat += 700;
      }

      // Check for mate in 1 against bot
      const sim2 = new Chess(sim.fen());
      sim2.move({
        from: reply.from,
        to: reply.to,
        promotion: reply.promotion,
      });
      if (sim2.isCheckmate()) {
        threat = 95000;
      } else if (sim.get(move.to)?.color === botColor && reply.to === move.to) {
        // Penalize moving a piece directly to a square where it can be captured profitably
        const capturedPiece = move.captured ? PIECE_VALUES[move.captured] : 0;
        const netExchange = PIECE_VALUES[move.piece] - capturedPiece;
        if (netExchange > 0) {
          threat = Math.max(threat, netExchange * 0.92);
        }
      }

      if (threat > worstReplyPenalty) {
        worstReplyPenalty = threat;
      }
    }

    score -= worstReplyPenalty * 0.88;

    // Gentle variation among near-equal moves so gameplay feels organic
    score += (Math.random() - 0.5) * 10;

    if (score > bestScore + 1e-6) {
      bestScore = score;
      candidates = [move];
    } else if (Math.abs(score - bestScore) <= 6) {
      candidates.push(move);
    }
  }

  return candidates[Math.floor(Math.random() * candidates.length)] ?? legalMoves[0];
}
