export interface CompositionNote {
  id: number;
  /** Start time in seconds from beginning of piece */
  time: number;
  /** Sustain/release duration in seconds */
  duration: number;
  /** Musical pitch name (e.g. A2, E4, C5) */
  note: string;
  /** Exact equal-temperament frequency in Hz */
  frequency: number;
  /** Expressive dynamic velocity [0..1] */
  velocity: number;
  hand: 'left' | 'right';
}

export interface MagicVisualKey {
  note: string;
  isBlack: boolean;
  pos: number;
}

/**
 * Full 2.5+ octave miniature visual keybed covering A2..F5 (20 white + 14 black keys)
 * so every left-hand bass note and soaring right-hand melody note in Bella Ciao lights cleanly.
 */
export const MAGIC_VISUAL_KEYS: MagicVisualKey[] = [
  {note: 'A2', isBlack: false, pos: 0},
  {note: 'A#2', isBlack: true, pos: 1.02},
  {note: 'B2', isBlack: false, pos: 1},

  {note: 'C3', isBlack: false, pos: 2},
  {note: 'C#3', isBlack: true, pos: 2.95},
  {note: 'D3', isBlack: false, pos: 3},
  {note: 'D#3', isBlack: true, pos: 4.04},
  {note: 'E3', isBlack: false, pos: 4},
  {note: 'F3', isBlack: false, pos: 5},
  {note: 'F#3', isBlack: true, pos: 5.95},
  {note: 'G3', isBlack: false, pos: 6},
  {note: 'G#3', isBlack: true, pos: 7.0},
  {note: 'A3', isBlack: false, pos: 7},
  {note: 'A#3', isBlack: true, pos: 8.05},
  {note: 'B3', isBlack: false, pos: 8},

  {note: 'C4', isBlack: false, pos: 9},
  {note: 'C#4', isBlack: true, pos: 9.95},
  {note: 'D4', isBlack: false, pos: 10},
  {note: 'D#4', isBlack: true, pos: 11.05},
  {note: 'E4', isBlack: false, pos: 11},
  {note: 'F4', isBlack: false, pos: 12},
  {note: 'F#4', isBlack: true, pos: 12.95},
  {note: 'G4', isBlack: false, pos: 13},
  {note: 'G#4', isBlack: true, pos: 14.0},
  {note: 'A4', isBlack: false, pos: 14},
  {note: 'A#4', isBlack: true, pos: 15.05},
  {note: 'B4', isBlack: false, pos: 15},

  {note: 'C5', isBlack: false, pos: 16},
  {note: 'C#5', isBlack: true, pos: 16.95},
  {note: 'D5', isBlack: false, pos: 17},
  {note: 'D#5', isBlack: true, pos: 18.05},
  {note: 'E5', isBlack: false, pos: 18},
  {note: 'F5', isBlack: false, pos: 19},
];

export const MAGIC_WHITE_KEYS = MAGIC_VISUAL_KEYS.filter((k) => !k.isBlack);
export const MAGIC_BLACK_KEYS = MAGIC_VISUAL_KEYS.filter((k) => k.isBlack);

const NOTE_FREQUENCIES: Record<string, number> = {
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
  'C#3': 138.59,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  'G#3': 207.65,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  'C#4': 277.18,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  'G#4': 415.3,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
};

interface RawNoteSpec {
  time: number;
  duration: number;
  note: string;
  velocity: number;
  hand: 'left' | 'right';
}

/**
 * Coherent 30.0-second solo piano arrangement of "Bella Ciao" in A minor (~108 BPM):
 * - 00:00–00:15: Gentle expressive Part I introducing the signature E4-A4-B4-C5-A4 motif
 *   twice, climbing through the chorus (E5-D5-E5-F5) over soft Am -> Dm -> E -> Am arpeggios.
 * - 00:15–00:30: Richer rhythmic reprise building dynamically through the middle chorus,
 *   then easing into a graceful ritardando and warm rolled A-minor resolved ending.
 */
const RAW_SCORE: RawNoteSpec[] = [
  // =========================================================================
  // PART I — Gentle Opening Statement (0.0s – 15.2s)
  // =========================================================================

  // Motif 1: E4 - A4 - B4 - C5 - A4 (Am broken chord)
  {time: 0.15, duration: 0.34, note: 'E4', velocity: 0.58, hand: 'right'},
  {time: 0.43, duration: 0.34, note: 'A4', velocity: 0.62, hand: 'right'},
  {time: 0.71, duration: 0.34, note: 'B4', velocity: 0.64, hand: 'right'},
  {time: 0.99, duration: 0.56, note: 'C5', velocity: 0.72, hand: 'right'},
  {time: 1.54, duration: 0.82, note: 'A4', velocity: 0.65, hand: 'right'},

  {time: 0.99, duration: 1.35, note: 'A2', velocity: 0.3, hand: 'left'},
  {time: 1.27, duration: 1.05, note: 'E3', velocity: 0.25, hand: 'left'},
  {time: 1.55, duration: 0.85, note: 'A3', velocity: 0.26, hand: 'left'},
  {time: 1.83, duration: 0.65, note: 'C4', velocity: 0.24, hand: 'left'},

  // Motif 2: E4 - A4 - B4 - C5 - A4 (Am subtle response)
  {time: 2.38, duration: 0.34, note: 'E4', velocity: 0.6, hand: 'right'},
  {time: 2.66, duration: 0.34, note: 'A4', velocity: 0.64, hand: 'right'},
  {time: 2.94, duration: 0.34, note: 'B4', velocity: 0.66, hand: 'right'},
  {time: 3.22, duration: 0.56, note: 'C5', velocity: 0.74, hand: 'right'},
  {time: 3.77, duration: 0.82, note: 'A4', velocity: 0.66, hand: 'right'},

  {time: 3.22, duration: 1.35, note: 'A2', velocity: 0.32, hand: 'left'},
  {time: 3.5, duration: 1.05, note: 'E3', velocity: 0.26, hand: 'left'},
  {time: 3.78, duration: 0.85, note: 'C4', velocity: 0.26, hand: 'left'},
  {time: 4.06, duration: 0.65, note: 'A3', velocity: 0.24, hand: 'left'},

  // Motif 3 & Bridge: E4 - A4 - B4 - C5 ... B4 - A4 - C5 - B4 - A4
  {time: 4.6, duration: 0.34, note: 'E4', velocity: 0.62, hand: 'right'},
  {time: 4.88, duration: 0.34, note: 'A4', velocity: 0.66, hand: 'right'},
  {time: 5.16, duration: 0.34, note: 'B4', velocity: 0.68, hand: 'right'},
  {time: 5.44, duration: 0.54, note: 'C5', velocity: 0.75, hand: 'right'},
  {time: 5.98, duration: 0.34, note: 'B4', velocity: 0.65, hand: 'right'},
  {time: 6.26, duration: 0.34, note: 'A4', velocity: 0.63, hand: 'right'},
  {time: 6.54, duration: 0.54, note: 'C5', velocity: 0.74, hand: 'right'},
  {time: 7.08, duration: 0.34, note: 'B4', velocity: 0.64, hand: 'right'},
  {time: 7.36, duration: 0.45, note: 'A4', velocity: 0.62, hand: 'right'},

  {time: 5.44, duration: 1.25, note: 'A2', velocity: 0.32, hand: 'left'},
  {time: 5.72, duration: 0.95, note: 'E3', velocity: 0.27, hand: 'left'},
  {time: 6.0, duration: 0.85, note: 'A3', velocity: 0.27, hand: 'left'},
  {time: 6.28, duration: 0.7, note: 'C4', velocity: 0.25, hand: 'left'},
  {time: 6.54, duration: 1.15, note: 'A2', velocity: 0.3, hand: 'left'},
  {time: 6.82, duration: 0.95, note: 'E3', velocity: 0.26, hand: 'left'},
  {time: 7.1, duration: 0.75, note: 'A3', velocity: 0.25, hand: 'left'},

  // Chorus 1 (Am -> Dm): E5 - E5 - E5 - D5 - E5 - F5 - F5
  {time: 7.72, duration: 0.38, note: 'E5', velocity: 0.76, hand: 'right'},
  {time: 8.12, duration: 0.38, note: 'E5', velocity: 0.78, hand: 'right'},
  {time: 8.52, duration: 0.5, note: 'E5', velocity: 0.8, hand: 'right'},
  {time: 9.02, duration: 0.3, note: 'D5', velocity: 0.72, hand: 'right'},
  {time: 9.3, duration: 0.32, note: 'E5', velocity: 0.76, hand: 'right'},
  {time: 9.6, duration: 0.54, note: 'F5', velocity: 0.84, hand: 'right'},
  {time: 10.16, duration: 0.82, note: 'F5', velocity: 0.78, hand: 'right'},

  {time: 7.72, duration: 1.15, note: 'A2', velocity: 0.32, hand: 'left'},
  {time: 8.12, duration: 0.95, note: 'E3', velocity: 0.27, hand: 'left'},
  {time: 8.52, duration: 0.85, note: 'C#4', velocity: 0.28, hand: 'left'},
  {time: 9.6, duration: 1.4, note: 'D3', velocity: 0.35, hand: 'left'},
  {time: 9.88, duration: 1.1, note: 'A3', velocity: 0.29, hand: 'left'},
  {time: 10.16, duration: 0.9, note: 'D4', velocity: 0.29, hand: 'left'},
  {time: 10.44, duration: 0.7, note: 'F4', velocity: 0.26, hand: 'left'},

  // Chorus Descent & Cadence 1 (Dm -> Am -> E -> Am): F5-E5-D5-F5-E5 | E5-D5-C5-B4 | E5-B4-C5-A4
  {time: 10.94, duration: 0.3, note: 'F5', velocity: 0.76, hand: 'right'},
  {time: 11.22, duration: 0.3, note: 'E5', velocity: 0.74, hand: 'right'},
  {time: 11.5, duration: 0.3, note: 'D5', velocity: 0.7, hand: 'right'},
  {time: 11.78, duration: 0.38, note: 'F5', velocity: 0.78, hand: 'right'},
  {time: 12.16, duration: 0.72, note: 'E5', velocity: 0.74, hand: 'right'},

  {time: 10.94, duration: 1.15, note: 'D3', velocity: 0.33, hand: 'left'},
  {time: 11.22, duration: 0.9, note: 'A3', velocity: 0.27, hand: 'left'},
  {time: 11.5, duration: 0.75, note: 'F4', velocity: 0.26, hand: 'left'},
  {time: 12.16, duration: 1.1, note: 'A2', velocity: 0.32, hand: 'left'},
  {time: 12.44, duration: 0.85, note: 'E3', velocity: 0.27, hand: 'left'},

  {time: 12.92, duration: 0.3, note: 'E5', velocity: 0.72, hand: 'right'},
  {time: 13.2, duration: 0.3, note: 'D5', velocity: 0.68, hand: 'right'},
  {time: 13.48, duration: 0.3, note: 'C5', velocity: 0.66, hand: 'right'},
  {time: 13.76, duration: 0.44, note: 'B4', velocity: 0.64, hand: 'right'},
  {time: 14.18, duration: 0.32, note: 'E5', velocity: 0.72, hand: 'right'},
  {time: 14.48, duration: 0.32, note: 'B4', velocity: 0.66, hand: 'right'},
  {time: 14.78, duration: 0.32, note: 'C5', velocity: 0.68, hand: 'right'},
  {time: 15.1, duration: 0.92, note: 'A4', velocity: 0.68, hand: 'right'},

  {time: 12.92, duration: 1.25, note: 'E3', velocity: 0.32, hand: 'left'},
  {time: 13.2, duration: 0.95, note: 'B3', velocity: 0.26, hand: 'left'},
  {time: 13.48, duration: 0.8, note: 'G#4', velocity: 0.26, hand: 'left'},
  {time: 14.18, duration: 0.9, note: 'E3', velocity: 0.3, hand: 'left'},
  {time: 14.48, duration: 0.7, note: 'G#3', velocity: 0.25, hand: 'left'},
  {time: 15.1, duration: 1.15, note: 'A2', velocity: 0.34, hand: 'left'},
  {time: 15.38, duration: 0.95, note: 'E3', velocity: 0.28, hand: 'left'},
  {time: 15.66, duration: 0.8, note: 'C4', velocity: 0.26, hand: 'left'},

  // =========================================================================
  // PART II — Expressive Middle Build & Graceful Resolved Ending (16.1s – 30.0s)
  // =========================================================================

  // Developed Motif 1 with flowing Am eighth-note arpeggios
  {time: 16.15, duration: 0.32, note: 'E4', velocity: 0.66, hand: 'right'},
  {time: 16.43, duration: 0.32, note: 'A4', velocity: 0.7, hand: 'right'},
  {time: 16.71, duration: 0.32, note: 'B4', velocity: 0.72, hand: 'right'},
  {time: 16.99, duration: 0.58, note: 'C5', velocity: 0.8, hand: 'right'},
  {time: 17.54, duration: 0.78, note: 'A4', velocity: 0.72, hand: 'right'},

  {time: 16.99, duration: 1.25, note: 'A2', velocity: 0.35, hand: 'left'},
  {time: 17.27, duration: 0.95, note: 'E3', velocity: 0.29, hand: 'left'},
  {time: 17.55, duration: 0.85, note: 'A3', velocity: 0.29, hand: 'left'},
  {time: 17.83, duration: 0.7, note: 'C4', velocity: 0.28, hand: 'left'},
  {time: 18.1, duration: 0.55, note: 'E4', velocity: 0.25, hand: 'left'},

  // Developed Motif 2 building forward
  {time: 18.38, duration: 0.32, note: 'E4', velocity: 0.68, hand: 'right'},
  {time: 18.66, duration: 0.32, note: 'A4', velocity: 0.72, hand: 'right'},
  {time: 18.94, duration: 0.32, note: 'B4', velocity: 0.74, hand: 'right'},
  {time: 19.22, duration: 0.56, note: 'C5', velocity: 0.82, hand: 'right'},
  {time: 19.77, duration: 0.36, note: 'B4', velocity: 0.74, hand: 'right'},
  {time: 20.05, duration: 0.36, note: 'A4', velocity: 0.72, hand: 'right'},
  {time: 20.33, duration: 0.56, note: 'C5', velocity: 0.8, hand: 'right'},
  {time: 20.88, duration: 0.34, note: 'B4', velocity: 0.72, hand: 'right'},
  {time: 21.16, duration: 0.45, note: 'A4', velocity: 0.7, hand: 'right'},

  {time: 19.22, duration: 1.2, note: 'A2', velocity: 0.35, hand: 'left'},
  {time: 19.5, duration: 0.95, note: 'E3', velocity: 0.29, hand: 'left'},
  {time: 19.78, duration: 0.8, note: 'A3', velocity: 0.29, hand: 'left'},
  {time: 20.33, duration: 1.2, note: 'A2', velocity: 0.34, hand: 'left'},
  {time: 20.61, duration: 0.95, note: 'E3', velocity: 0.29, hand: 'left'},
  {time: 20.89, duration: 0.8, note: 'C4', velocity: 0.28, hand: 'left'},

  // Middle Climax: E5 - E5 - E5 - D5 - E5 - F5 - F5 (Am -> A7 -> Dm)
  {time: 21.55, duration: 0.36, note: 'E5', velocity: 0.82, hand: 'right'},
  {time: 21.93, duration: 0.36, note: 'E5', velocity: 0.84, hand: 'right'},
  {time: 22.31, duration: 0.5, note: 'E5', velocity: 0.86, hand: 'right'},
  {time: 22.8, duration: 0.3, note: 'D5', velocity: 0.78, hand: 'right'},
  {time: 23.08, duration: 0.3, note: 'E5', velocity: 0.82, hand: 'right'},
  {time: 23.36, duration: 0.54, note: 'F5', velocity: 0.88, hand: 'right'},
  {time: 23.9, duration: 0.78, note: 'F5', velocity: 0.82, hand: 'right'},

  {time: 21.55, duration: 1.25, note: 'A2', velocity: 0.36, hand: 'left'},
  {time: 21.85, duration: 1.0, note: 'E3', velocity: 0.3, hand: 'left'},
  {time: 22.31, duration: 0.9, note: 'C#4', velocity: 0.3, hand: 'left'},
  {time: 23.36, duration: 1.4, note: 'D3', velocity: 0.38, hand: 'left'},
  {time: 23.64, duration: 1.1, note: 'A3', velocity: 0.31, hand: 'left'},
  {time: 23.92, duration: 0.95, note: 'D4', velocity: 0.31, hand: 'left'},
  {time: 24.2, duration: 0.8, note: 'F4', velocity: 0.28, hand: 'left'},

  // Expressive Descent (Dm -> Am -> E7)
  {time: 24.65, duration: 0.3, note: 'F5', velocity: 0.8, hand: 'right'},
  {time: 24.93, duration: 0.3, note: 'E5', velocity: 0.76, hand: 'right'},
  {time: 25.21, duration: 0.3, note: 'D5', velocity: 0.72, hand: 'right'},
  {time: 25.49, duration: 0.38, note: 'F5', velocity: 0.78, hand: 'right'},
  {time: 25.87, duration: 0.65, note: 'E5', velocity: 0.72, hand: 'right'},

  {time: 24.65, duration: 1.15, note: 'D3', velocity: 0.35, hand: 'left'},
  {time: 24.95, duration: 0.9, note: 'A3', velocity: 0.29, hand: 'left'},
  {time: 25.87, duration: 1.05, note: 'A2', velocity: 0.33, hand: 'left'},
  {time: 26.15, duration: 0.85, note: 'E3', velocity: 0.28, hand: 'left'},

  // Graceful Ritardando & Resolved A-minor Ending (26.5s – 30.0s)
  {time: 26.52, duration: 0.34, note: 'E5', velocity: 0.68, hand: 'right'},
  {time: 26.86, duration: 0.34, note: 'D5', velocity: 0.64, hand: 'right'},
  {time: 27.2, duration: 0.36, note: 'C5', velocity: 0.62, hand: 'right'},
  {time: 27.56, duration: 0.44, note: 'B4', velocity: 0.58, hand: 'right'},

  {time: 26.52, duration: 1.35, note: 'E3', velocity: 0.32, hand: 'left'},
  {time: 26.86, duration: 1.05, note: 'B3', velocity: 0.27, hand: 'left'},
  {time: 27.2, duration: 0.85, note: 'G#4', velocity: 0.26, hand: 'left'},

  {time: 27.98, duration: 0.4, note: 'E5', velocity: 0.62, hand: 'right'},
  {time: 28.38, duration: 0.42, note: 'B4', velocity: 0.56, hand: 'right'},
  {time: 28.78, duration: 0.45, note: 'C5', velocity: 0.58, hand: 'right'},

  // Final warm rolled A minor cadence ringing to 30.0s
  {time: 29.18, duration: 0.82, note: 'A2', velocity: 0.4, hand: 'left'},
  {time: 29.24, duration: 0.76, note: 'E3', velocity: 0.32, hand: 'left'},
  {time: 29.3, duration: 0.7, note: 'A3', velocity: 0.32, hand: 'left'},
  {time: 29.36, duration: 0.64, note: 'C4', velocity: 0.34, hand: 'left'},
  {time: 29.42, duration: 0.58, note: 'E4', velocity: 0.36, hand: 'right'},
  {time: 29.2, duration: 0.8, note: 'A4', velocity: 0.64, hand: 'right'},
];

export const MAGICAL_COMPOSITION: CompositionNote[] = RAW_SCORE.map(
  (item, idx) => ({
    id: idx + 1,
    time: item.time,
    duration: item.duration,
    note: item.note,
    frequency: NOTE_FREQUENCIES[item.note] ?? 440,
    velocity: item.velocity,
    hand: item.hand,
  }),
);

export const MAGICAL_COMPOSITION_DURATION = 30.0;
