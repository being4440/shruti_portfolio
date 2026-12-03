import {PortfolioTheme} from '../context/ThemeContext';

export type ButterflyEffectState =
  | 'idle'
  | 'takeoff'
  | 'exploring'
  | 'interacting'
  | 'returning'
  | 'completed';

export interface ButterflyTrailThemeSpec {
  particleColors: number[];
  emissiveHex: number;
  emissiveIntensity: number;
  messageBg: string;
  messageBorder: string;
  messageText: string;
  messageSecondary: string;
  messageShadow: string;
  motionCharacter: 'dreamy' | 'orbital' | 'playful';
}

export const BUTTERFLY_EFFECT_THEMES: Record<
  PortfolioTheme,
  ButterflyTrailThemeSpec
> = {
  lavender: {
    particleColors: [0xb99ad9, 0xd9a6d6, 0xc18acf, 0xe8d9f5, 0xf4ecfa],
    emissiveHex: 0x9275b8,
    emissiveIntensity: 0.16,
    messageBg: 'rgba(244, 236, 250, 0.94)',
    messageBorder: 'rgba(169, 138, 203, 0.6)',
    messageText: '#30243D',
    messageSecondary: '#76518F',
    messageShadow:
      '0 18px 40px -12px rgba(118, 81, 143, 0.28), 0 4px 14px rgba(48, 36, 61, 0.1)',
    motionCharacter: 'dreamy',
  },
  'midnight-ocean': {
    particleColors: [0x78dfff, 0x84a4ff, 0x4169e1, 0xc2d3ff, 0xa8c0ff],
    emissiveHex: 0x4169e1,
    emissiveIntensity: 0.55,
    messageBg: 'rgba(14, 23, 72, 0.94)',
    messageBorder: 'rgba(120, 223, 255, 0.55)',
    messageText: '#F0F4FF',
    messageSecondary: '#78DFFF',
    messageShadow:
      '0 20px 44px -10px rgba(4, 7, 24, 0.78), 0 0 26px rgba(120, 223, 255, 0.22)',
    motionCharacter: 'orbital',
  },
  'minty-pop': {
    particleColors: [0xa9e8cb, 0x91ddd9, 0xf4bfd6, 0xd1b9ef, 0xffe49a],
    emissiveHex: 0x91ddd9,
    emissiveIntensity: 0.18,
    messageBg: 'rgba(244, 255, 250, 0.95)',
    messageBorder: 'rgba(107, 184, 159, 0.62)',
    messageText: '#223C34',
    messageSecondary: '#387C68',
    messageShadow:
      '0 18px 38px -12px rgba(56, 124, 104, 0.24), 0 4px 14px rgba(38, 61, 54, 0.08)',
    motionCharacter: 'playful',
  },
};
