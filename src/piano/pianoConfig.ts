export interface PianoKeyDef {
  note: string;
  label: string;
  frequency: number;
  isBlack: boolean;
  shortcut?: string;
  /** Zero-based white key index (or seam position for black keys) */
  whiteIndex: number;
}

/**
 * Keyboard covers G3..C5 so the full C4..C5 octave (A,W,S,E,D,F,T,G,Y,H,U,J,K)
 * and the lower G3..B3 lead-in (Z,X,C) needed for the secret phrase are all playable.
 */
export const PIANO_KEYS: PianoKeyDef[] = [
  {note: 'G3', label: 'G', frequency: 196.0, isBlack: false, shortcut: 'Z', whiteIndex: 0},
  {note: 'G#3', label: 'G#', frequency: 207.65, isBlack: true, whiteIndex: 0.98},
  {note: 'A3', label: 'A', frequency: 220.0, isBlack: false, shortcut: 'X', whiteIndex: 1},
  {note: 'A#3', label: 'A#', frequency: 233.08, isBlack: true, whiteIndex: 2.04},
  {note: 'B3', label: 'B', frequency: 246.94, isBlack: false, shortcut: 'C', whiteIndex: 2},

  {note: 'C4', label: 'C4', frequency: 261.63, isBlack: false, shortcut: 'A', whiteIndex: 3},
  {note: 'C#4', label: 'C#', frequency: 277.18, isBlack: true, shortcut: 'W', whiteIndex: 3.95},
  {note: 'D4', label: 'D', frequency: 293.66, isBlack: false, shortcut: 'S', whiteIndex: 4},
  {note: 'D#4', label: 'D#', frequency: 311.13, isBlack: true, shortcut: 'E', whiteIndex: 5.05},
  {note: 'E4', label: 'E', frequency: 329.63, isBlack: false, shortcut: 'D', whiteIndex: 5},
  {note: 'F4', label: 'F', frequency: 349.23, isBlack: false, shortcut: 'F', whiteIndex: 6},
  {note: 'F#4', label: 'F#', frequency: 369.99, isBlack: true, shortcut: 'T', whiteIndex: 6.94},
  {note: 'G4', label: 'G', frequency: 392.0, isBlack: false, shortcut: 'G', whiteIndex: 7},
  {note: 'G#4', label: 'G#', frequency: 415.3, isBlack: true, shortcut: 'Y', whiteIndex: 8.0},
  {note: 'A4', label: 'A', frequency: 440.0, isBlack: false, shortcut: 'H', whiteIndex: 8},
  {note: 'A#4', label: 'A#', frequency: 466.16, isBlack: true, shortcut: 'U', whiteIndex: 9.06},
  {note: 'B4', label: 'B', frequency: 493.88, isBlack: false, shortcut: 'J', whiteIndex: 9},
  {note: 'C5', label: 'C5', frequency: 523.25, isBlack: false, shortcut: 'K', whiteIndex: 10},
];

export const WHITE_KEYS = PIANO_KEYS.filter((k) => !k.isBlack);
export const BLACK_KEYS = PIANO_KEYS.filter((k) => k.isBlack);

export const KEY_BY_SHORTCUT: Record<string, PianoKeyDef> = {};
for (const key of PIANO_KEYS) {
  if (key.shortcut) {
    KEY_BY_SHORTCUT[key.shortcut.toLowerCase()] = key;
  }
}

export const KEY_BY_NOTE: Record<string, PianoKeyDef> = {};
for (const key of PIANO_KEYS) {
  KEY_BY_NOTE[key.note] = key;
}

/** Original musical phrase: C4 -> E4 -> G4 -> E4 -> C4 -> G3 -> C4 */
export const TARGET_MELODY_SEQUENCE: readonly string[] = [
  'C4',
  'E4',
  'G4',
  'E4',
  'C4',
  'G3',
  'C4',
];

export const PIANO_CLUES: readonly string[] = [
  'Sometimes the right combination sounds better than it looks.',
  'Seven little notes are waiting.',
  'Try starting somewhere in C.',
];
