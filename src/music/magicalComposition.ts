export interface CompositionNote {
  id: number;
  /** Start time in seconds from beginning of piece */
  time: number;
  /** Sustain/release duration in seconds */
  duration: number;
  /** Musical pitch name (e.g. B3, E4, F#4, D5) */
  note: string;
  /** Exact equal-temperament frequency in Hz */
  frequency: number;
  /** Expressive dynamic velocity [0..1] */
  velocity: number;
  hand: 'left' | 'right';
}

const NOTE_FREQUENCIES: Record<string, number> = {
  E3: 164.81,
  'F#3': 185.0,
  G3: 196.0,
  'G#3': 207.65,
  A3: 220.0,
  'A#3': 233.08,
  B3: 246.94,
  C4: 261.63,
  'C#4': 277.18,
  D4: 293.66,
  'D#4': 311.13,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  G4: 392.0,
  'G#4': 415.3,
  A4: 440.0,
  'A#4': 466.16,
  B4: 493.88,
  C5: 523.25,
  'C#5': 554.37,
  D5: 587.33,
};

/**
 * Maps bass/upper extension notes smoothly onto the PianoChamber keybed (G3..C5)
 * so every sounding voice illuminates an authentic key without altering the Easter egg layout.
 */
export const CHAMBER_VISUAL_NOTE_ALIAS: Record<string, string> = {
  E3: 'E4',
  'F#3': 'F#4',
  'C#5': 'C#4',
  D5: 'D4',
};

interface RawNoteSpec {
  time: number;
  duration: number;
  note: string;
  velocity: number;
  hand: 'left' | 'right';
}

/**
 * Web Audio solo piano arrangement of Hedwig's Theme (3/8 waltz pulse, ~19.6s)
 * triggered exclusively when the visitor chooses "Sprinkle some magic" inside the Piano chamber.
 */
const RAW_SCORE: RawNoteSpec[] = [
  // Pickup
  {time: 0.12, duration: 0.45, note: 'B3', velocity: 0.55, hand: 'right'},

  // Bar 1: Em
  {time: 0.52, duration: 1.15, note: 'E3', velocity: 0.36, hand: 'left'},
  {time: 0.52, duration: 0.68, note: 'E4', velocity: 0.64, hand: 'right'},
  {time: 0.92, duration: 0.72, note: 'B3', velocity: 0.28, hand: 'left'},
  {time: 1.12, duration: 0.28, note: 'G4', velocity: 0.6, hand: 'right'},
  {time: 1.32, duration: 0.46, note: 'F#4', velocity: 0.58, hand: 'right'},

  // Bar 2
  {time: 1.72, duration: 1.15, note: 'G3', velocity: 0.34, hand: 'left'},
  {time: 1.72, duration: 0.88, note: 'E4', velocity: 0.62, hand: 'right'},
  {time: 2.12, duration: 0.75, note: 'B3', velocity: 0.28, hand: 'left'},
  {time: 2.52, duration: 0.52, note: 'B4', velocity: 0.72, hand: 'right'},

  // Bar 3: Am6 / A minor color
  {time: 2.92, duration: 1.25, note: 'A3', velocity: 0.35, hand: 'left'},
  {time: 2.92, duration: 1.25, note: 'A4', velocity: 0.74, hand: 'right'},
  {time: 3.32, duration: 0.8, note: 'C4', velocity: 0.28, hand: 'left'},

  // Bar 4: B7 / F# suspension
  {time: 4.12, duration: 1.25, note: 'B3', velocity: 0.34, hand: 'left'},
  {time: 4.12, duration: 1.25, note: 'F#4', velocity: 0.66, hand: 'right'},
  {time: 4.52, duration: 0.75, note: 'D#4', velocity: 0.26, hand: 'left'},

  // Bar 5: Em repeat
  {time: 5.32, duration: 1.15, note: 'E3', velocity: 0.36, hand: 'left'},
  {time: 5.32, duration: 0.68, note: 'E4', velocity: 0.65, hand: 'right'},
  {time: 5.72, duration: 0.72, note: 'B3', velocity: 0.28, hand: 'left'},
  {time: 5.92, duration: 0.28, note: 'G4', velocity: 0.62, hand: 'right'},
  {time: 6.12, duration: 0.46, note: 'F#4', velocity: 0.6, hand: 'right'},

  // Bar 6: Mysterious chromatic dip (D#4 -> F4 -> B3)
  {time: 6.52, duration: 1.15, note: 'B3', velocity: 0.34, hand: 'left'},
  {time: 6.52, duration: 0.88, note: 'D#4', velocity: 0.62, hand: 'right'},
  {time: 7.32, duration: 0.48, note: 'F4', velocity: 0.6, hand: 'right'},

  // Bar 7-8: Low resonant B3
  {time: 7.72, duration: 1.85, note: 'E3', velocity: 0.34, hand: 'left'},
  {time: 7.72, duration: 1.9, note: 'B3', velocity: 0.64, hand: 'right'},
  {time: 8.12, duration: 1.35, note: 'G3', velocity: 0.26, hand: 'left'},

  // Pickup into Phrase 2
  {time: 9.72, duration: 0.45, note: 'B3', velocity: 0.58, hand: 'right'},

  // Bar 9: Em
  {time: 10.12, duration: 1.15, note: 'E3', velocity: 0.38, hand: 'left'},
  {time: 10.12, duration: 0.68, note: 'E4', velocity: 0.68, hand: 'right'},
  {time: 10.52, duration: 0.72, note: 'B3', velocity: 0.3, hand: 'left'},
  {time: 10.72, duration: 0.28, note: 'G4', velocity: 0.64, hand: 'right'},
  {time: 10.92, duration: 0.46, note: 'F#4', velocity: 0.62, hand: 'right'},

  // Bar 10
  {time: 11.32, duration: 1.15, note: 'G3', velocity: 0.36, hand: 'left'},
  {time: 11.32, duration: 0.88, note: 'E4', velocity: 0.66, hand: 'right'},
  {time: 11.72, duration: 0.75, note: 'B3', velocity: 0.3, hand: 'left'},
  {time: 12.12, duration: 0.52, note: 'B4', velocity: 0.76, hand: 'right'},

  // Bar 11: Soaring high D5 -> C#5
  {time: 12.52, duration: 1.15, note: 'G3', velocity: 0.38, hand: 'left'},
  {time: 12.52, duration: 0.88, note: 'D5', velocity: 0.82, hand: 'right'},
  {time: 12.92, duration: 0.75, note: 'D4', velocity: 0.32, hand: 'left'},
  {time: 13.32, duration: 0.5, note: 'C#5', velocity: 0.76, hand: 'right'},

  // Bar 12: Chromatic shift C5 -> G#4
  {time: 13.72, duration: 1.15, note: 'G#3', velocity: 0.36, hand: 'left'},
  {time: 13.72, duration: 0.88, note: 'C5', velocity: 0.78, hand: 'right'},
  {time: 14.12, duration: 0.75, note: 'D#4', velocity: 0.28, hand: 'left'},
  {time: 14.52, duration: 0.5, note: 'G#4', velocity: 0.68, hand: 'right'},

  // Bar 13: C5 -> B4 -> A#4
  {time: 14.92, duration: 1.15, note: 'A3', velocity: 0.38, hand: 'left'},
  {time: 14.92, duration: 0.66, note: 'C5', velocity: 0.78, hand: 'right'},
  {time: 15.52, duration: 0.28, note: 'B4', velocity: 0.72, hand: 'right'},
  {time: 15.72, duration: 0.46, note: 'A#4', velocity: 0.7, hand: 'right'},

  // Bar 14: A#3 -> G4
  {time: 16.12, duration: 1.15, note: 'F#3', velocity: 0.34, hand: 'left'},
  {time: 16.12, duration: 0.88, note: 'A#3', velocity: 0.66, hand: 'right'},
  {time: 16.92, duration: 0.52, note: 'G4', velocity: 0.66, hand: 'right'},

  // Bar 15-16: Enchanted resolving E minor bell chord
  {time: 17.32, duration: 2.25, note: 'E3', velocity: 0.42, hand: 'left'},
  {time: 17.32, duration: 2.25, note: 'E4', velocity: 0.72, hand: 'right'},
  {time: 17.48, duration: 2.05, note: 'B3', velocity: 0.34, hand: 'left'},
  {time: 17.64, duration: 1.9, note: 'G4', velocity: 0.4, hand: 'right'},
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

export const MAGICAL_COMPOSITION_DURATION = 19.6;
