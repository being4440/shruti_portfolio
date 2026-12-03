import {PortfolioTheme} from '../context/ThemeContext';

export type ChaosPhase =
  | 'idle'
  | 'instability'
  | 'controlled'
  | 'peak'
  | 'reconstruction';

export type ChaosMotionStyle = 'curved' | 'orbital' | 'elastic';

export interface ChaosThemeSpec {
  id: PortfolioTheme;
  codename: string;
  motionStyle: ChaosMotionStyle;
  paletteHex: number[];
  streakHex: number;
  ringHex: number;
  toastBg: string;
  toastBorder: string;
  toastText: string;
  toastAccent: string;
  toastShadow: string;
  centerBackdropBg: string;
  centerHeadingText: string;
  centerAccentText: string;
  glowFilter: string;
  borderPulseColor: string;
}

export const CHAOS_THEME_SPECS: Record<PortfolioTheme, ChaosThemeSpec> = {
  lavender: {
    id: 'lavender',
    codename: 'Dream Disorder',
    motionStyle: 'curved',
    paletteHex: [0xb99ad9, 0xc18acf, 0xa8a9e8, 0xd9a6d6, 0xf4ecfa, 0x9275b8],
    streakHex: 0xd9a6d6,
    ringHex: 0xc18acf,
    toastBg: 'rgba(244, 236, 250, 0.94)',
    toastBorder: 'rgba(146, 117, 184, 0.55)',
    toastText: '#30243D',
    toastAccent: '#76518F',
    toastShadow:
      '0 18px 44px -10px rgba(118, 81, 143, 0.34), 0 4px 16px rgba(48, 36, 61, 0.12)',
    centerBackdropBg:
      'radial-gradient(ellipse at center, rgba(244, 236, 250, 0.92) 0%, rgba(232, 217, 245, 0.88) 65%, rgba(217, 166, 214, 0.72) 100%)',
    centerHeadingText: '#30243D',
    centerAccentText: '#76518F',
    glowFilter: 'drop-shadow(0 12px 28px rgba(185, 154, 217, 0.45))',
    borderPulseColor: 'rgba(185, 154, 217, 0.85)',
  },
  'midnight-ocean': {
    id: 'midnight-ocean',
    codename: 'System Failure',
    motionStyle: 'orbital',
    paletteHex: [0x78dfff, 0x648bff, 0x4169e1, 0x192c82, 0xd6e2ff, 0x99ebff],
    streakHex: 0x78dfff,
    ringHex: 0x648bff,
    toastBg: 'rgba(14, 24, 72, 0.93)',
    toastBorder: 'rgba(120, 223, 255, 0.58)',
    toastText: '#F0F5FF',
    toastAccent: '#78DFFF',
    toastShadow:
      '0 20px 50px -8px rgba(4, 10, 42, 0.72), 0 0 28px rgba(120, 223, 255, 0.28)',
    centerBackdropBg:
      'radial-gradient(ellipse at center, rgba(16, 28, 84, 0.93) 0%, rgba(19, 36, 108, 0.88) 70%, rgba(25, 44, 130, 0.78) 100%)',
    centerHeadingText: '#F5F8FF',
    centerAccentText: '#78DFFF',
    glowFilter: 'drop-shadow(0 0 22px rgba(120, 223, 255, 0.42))',
    borderPulseColor: 'rgba(120, 223, 255, 0.85)',
  },
  'minty-pop': {
    id: 'minty-pop',
    codename: 'Playground Breakdown',
    motionStyle: 'elastic',
    paletteHex: [
      0xa9e8cb, 0x91ddd9, 0xa9d9f5, 0xb9b9f0, 0xd1b9ef, 0xf4bfd6, 0xffd0b5,
      0xffe49a,
    ],
    streakHex: 0x91ddd9,
    ringHex: 0xf4bfd6,
    toastBg: 'rgba(255, 253, 249, 0.95)',
    toastBorder: 'rgba(120, 200, 180, 0.65)',
    toastText: '#244038',
    toastAccent: '#2C7D67',
    toastShadow:
      '0 18px 42px -10px rgba(72, 165, 140, 0.28), 0 6px 18px rgba(185, 185, 240, 0.25)',
    centerBackdropBg:
      'radial-gradient(ellipse at center, rgba(255, 253, 249, 0.95) 0%, rgba(226, 250, 240, 0.9) 60%, rgba(217, 238, 252, 0.82) 100%)',
    centerHeadingText: '#223C34',
    centerAccentText: '#2C7D67',
    glowFilter: 'drop-shadow(0 12px 26px rgba(145, 221, 217, 0.46))',
    borderPulseColor: 'rgba(145, 221, 217, 0.9)',
  },
};
