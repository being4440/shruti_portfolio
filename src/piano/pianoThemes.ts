import {PortfolioTheme} from '../context/ThemeContext';

export interface PianoThemePalette {
  backdropBg: string;
  panelBg: string;
  panelBorder: string;
  panelShadow: string;
  kickerText: string;
  subtitleText: string;
  mutedText: string;
  accentText: string;
  controlBg: string;
  controlBorder: string;
  controlText: string;
  controlActiveBg: string;
  controlActiveBorder: string;
  controlActiveText: string;
  bedBg: string;
  bedBorder: string;
  whiteKeyBg: string;
  whiteKeyPressedBg: string;
  whiteKeyBorder: string;
  whiteKeyText: string;
  whiteKeyShadow: string;
  blackKeyBg: string;
  blackKeyPressedBg: string;
  blackKeyBorder: string;
  blackKeyText: string;
  notePulseColor: string;
  progressDotEmpty: string;
  progressDotFilled: string;
  discoveryBg: string;
  discoveryBorder: string;
  discoveryQuote: string;
  discoverySub: string;
  clueBg: string;
  clueBorder: string;
}

export const PIANO_THEMES: Record<PortfolioTheme, PianoThemePalette> = {
  lavender: {
    backdropBg: 'rgba(48, 36, 61, 0.48)',
    panelBg: 'linear-gradient(155deg, #F8F3FC 0%, #EFE5F7 58%, #E6D8F3 100%)',
    panelBorder: '#C6B1DC',
    panelShadow:
      '0 28px 64px -16px rgba(48, 36, 61, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
    kickerText: '#76518F',
    subtitleText: '#594B68',
    mutedText: '#6E5D80',
    accentText: '#76518F',
    controlBg: 'rgba(255, 255, 255, 0.72)',
    controlBorder: '#C9B6DC',
    controlText: '#30243D',
    controlActiveBg: '#76518F',
    controlActiveBorder: '#5D3D74',
    controlActiveText: '#F8F3FC',
    bedBg: '#DFD0EE',
    bedBorder: '#BFA7D9',
    whiteKeyBg: 'linear-gradient(180deg, #FFFFFF 0%, #FAF6FE 78%, #EFE6F7 100%)',
    whiteKeyPressedBg:
      'linear-gradient(180deg, #EADCF6 0%, #D9C0EE 82%, #CCAEE7 100%)',
    whiteKeyBorder: '#C4AFDB',
    whiteKeyText: '#594B68',
    whiteKeyShadow:
      '0 4px 0 #C4AFDB, 0 6px 10px -4px rgba(48, 36, 61, 0.22)',
    blackKeyBg: 'linear-gradient(180deg, #47345E 0%, #302242 85%, #231831 100%)',
    blackKeyPressedBg:
      'linear-gradient(180deg, #76518F 0%, #5B3B73 85%, #462B5B 100%)',
    blackKeyBorder: '#231831',
    blackKeyText: '#E9DCF6',
    notePulseColor: '#76518F',
    progressDotEmpty: 'rgba(118, 81, 143, 0.22)',
    progressDotFilled: '#76518F',
    discoveryBg: 'linear-gradient(135deg, #F5EEFB 0%, #E9DAF6 100%)',
    discoveryBorder: '#9D7EC2',
    discoveryQuote: '#30243D',
    discoverySub: '#76518F',
    clueBg: 'rgba(255, 255, 255, 0.65)',
    clueBorder: '#C9B6DC',
  },
  'midnight-ocean': {
    backdropBg: 'rgba(4, 7, 24, 0.76)',
    panelBg: 'linear-gradient(155deg, #10184C 0%, #152164 58%, #1A2B7D 100%)',
    panelBorder: '#354FB5',
    panelShadow:
      '0 30px 70px -14px rgba(2, 4, 16, 0.85), 0 0 36px -8px rgba(65, 105, 225, 0.35), inset 0 1px 0 rgba(132, 164, 255, 0.24)',
    kickerText: '#78DFFF',
    subtitleText: '#C2CEF2',
    mutedText: '#9BAEE5',
    accentText: '#78DFFF',
    controlBg: 'rgba(16, 22, 68, 0.78)',
    controlBorder: '#344EB2',
    controlText: '#F0F4FF',
    controlActiveBg: '#4169E1',
    controlActiveBorder: '#78DFFF',
    controlActiveText: '#FFFFFF',
    bedBg: '#090F33',
    bedBorder: '#2B429E',
    whiteKeyBg: 'linear-gradient(180deg, #F8FAFF 0%, #EBF1FF 78%, #DAE5FF 100%)',
    whiteKeyPressedBg:
      'linear-gradient(180deg, #B5D7FF 0%, #80B3FF 85%, #5C95F5 100%)',
    whiteKeyBorder: '#435EC4',
    whiteKeyText: '#2A3B7A',
    whiteKeyShadow:
      '0 4px 0 #344CA8, 0 6px 14px -4px rgba(4, 7, 24, 0.65)',
    blackKeyBg: 'linear-gradient(180deg, #10194B 0%, #070C29 88%, #04071A 100%)',
    blackKeyPressedBg:
      'linear-gradient(180deg, #4169E1 0%, #2748B8 85%, #19318A 100%)',
    blackKeyBorder: '#263B94',
    blackKeyText: '#9CC0FF',
    notePulseColor: '#78DFFF',
    progressDotEmpty: 'rgba(120, 223, 255, 0.24)',
    progressDotFilled: '#78DFFF',
    discoveryBg: 'linear-gradient(135deg, #142269 0%, #1D318C 100%)',
    discoveryBorder: '#78DFFF',
    discoveryQuote: '#F4F8FF',
    discoverySub: '#78DFFF',
    clueBg: 'rgba(10, 16, 54, 0.72)',
    clueBorder: '#354FB5',
  },
  'minty-pop': {
    backdropBg: 'rgba(38, 61, 54, 0.4)',
    panelBg: 'linear-gradient(155deg, #F5FFFA 0%, #E6FAF2 58%, #EEF7FE 100%)',
    panelBorder: '#B1E2CE',
    panelShadow:
      '0 28px 60px -16px rgba(38, 61, 54, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.94)',
    kickerText: '#387C68',
    subtitleText: '#4D665C',
    mutedText: '#4D665C',
    accentText: '#2E725E',
    controlBg: 'rgba(255, 255, 255, 0.84)',
    controlBorder: '#A9DCC8',
    controlText: '#263D36',
    controlActiveBg: '#387C68',
    controlActiveBorder: '#2A6150',
    controlActiveText: '#F4FFFA',
    bedBg: '#CDEFE2',
    bedBorder: '#9FD6C1',
    whiteKeyBg: 'linear-gradient(180deg, #FFFFFF 0%, #F4FFFA 78%, #E4F8F0 100%)',
    whiteKeyPressedBg:
      'linear-gradient(180deg, #FBE7F0 0%, #F4BFD6 78%, #E6A9C5 100%)',
    whiteKeyBorder: '#A2D8C4',
    whiteKeyText: '#3E5B51',
    whiteKeyShadow:
      '0 4px 0 #9CD4BF, 0 6px 10px -4px rgba(38, 61, 54, 0.18)',
    blackKeyBg: 'linear-gradient(180deg, #325147 0%, #223831 85%, #182923 100%)',
    blackKeyPressedBg:
      'linear-gradient(180deg, #7C63A6 0%, #5F4A87 85%, #49376B 100%)',
    blackKeyBorder: '#182923',
    blackKeyText: '#DDF7EE',
    notePulseColor: '#387C68',
    progressDotEmpty: 'rgba(56, 124, 104, 0.24)',
    progressDotFilled: '#387C68',
    discoveryBg:
      'linear-gradient(135deg, #F4FFFA 0%, #E0F7EE 55%, #FBEBF2 100%)',
    discoveryBorder: '#55A68C',
    discoveryQuote: '#223C34',
    discoverySub: '#2C7D67',
    clueBg: 'rgba(255, 255, 255, 0.78)',
    clueBorder: '#A9DCC8',
  },
};
