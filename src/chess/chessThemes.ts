import {PortfolioTheme} from '../context/ThemeContext';

export interface ChessThemePalette {
  name: string;
  frameBg: string;
  frameBorder: string;
  frameShadow: string;
  coordText: string;
  lightSquare: string;
  darkSquare: string;
  selectedSquare: string;
  selectedRing: string;
  lastMoveOverlay: string;
  legalDot: string;
  captureRing: string;
  checkGlow: string;
  checkBadgeBg: string;
  checkBadgeText: string;
  whitePieceFill: string;
  whitePieceStroke: string;
  whitePieceAccent: string;
  blackPieceFill: string;
  blackPieceStroke: string;
  blackPieceDetail: string;
  panelBg: string;
  panelBorder: string;
  textPrimary: string;
  textSecondary: string;
  accentText: string;
  buttonBg: string;
  buttonText: string;
  buttonHoverBg: string;
  secondaryBtnBg: string;
  secondaryBtnBorder: string;
  secondaryBtnText: string;
  discoveryBg: string;
  discoveryBorder: string;
  discoveryQuote: string;
  discoverySub: string;
}

export const CHESS_THEME_PALETTES: Record<PortfolioTheme, ChessThemePalette> = {
  lavender: {
    name: 'Lavender',
    frameBg: '#E8D9F5',
    frameBorder: '#A98ACB',
    frameShadow:
      '0 20px 44px -12px rgba(48, 36, 61, 0.22), 0 8px 20px -6px rgba(118, 81, 143, 0.18)',
    coordText: '#594B68',
    lightSquare: '#F4ECFA',
    darkSquare: '#A687C8',
    selectedSquare: 'rgba(118, 81, 143, 0.34)',
    selectedRing: '#5D3D74',
    lastMoveOverlay: 'rgba(193, 138, 207, 0.26)',
    legalDot: 'rgba(66, 42, 92, 0.56)',
    captureRing: '#8A3B6A',
    checkGlow: 'rgba(176, 48, 96, 0.44)',
    checkBadgeBg: '#FCEBF1',
    checkBadgeText: '#8A234B',
    whitePieceFill: '#FFFDFC',
    whitePieceStroke: '#30243D',
    whitePieceAccent: '#C9B6DC',
    blackPieceFill: '#3A2650',
    blackPieceStroke: '#221433',
    blackPieceDetail: '#D9C8EE',
    panelBg: '#F4ECFA',
    panelBorder: '#C9B6DC',
    textPrimary: '#30243D',
    textSecondary: '#594B68',
    accentText: '#76518F',
    buttonBg: '#76518F',
    buttonText: '#F4ECFA',
    buttonHoverBg: '#5D3D74',
    secondaryBtnBg: '#E8D9F5',
    secondaryBtnBorder: '#B99AD9',
    secondaryBtnText: '#30243D',
    discoveryBg: 'linear-gradient(135deg, #F4ECFA 0%, #EAD9F4 100%)',
    discoveryBorder: '#9275B8',
    discoveryQuote: '#30243D',
    discoverySub: '#76518F',
  },
  'midnight-ocean': {
    name: 'Midnight Ocean',
    frameBg: '#10184B',
    frameBorder: '#3B5FD4',
    frameShadow:
      '0 24px 54px -10px rgba(4, 7, 24, 0.85), 0 0 30px -6px rgba(120, 223, 255, 0.22)',
    coordText: '#9BB3F5',
    lightSquare: '#2A47A8',
    darkSquare: '#121C58',
    selectedSquare: 'rgba(120, 223, 255, 0.28)',
    selectedRing: '#78DFFF',
    lastMoveOverlay: 'rgba(120, 223, 255, 0.16)',
    legalDot: '#78DFFF',
    captureRing: '#78DFFF',
    checkGlow: 'rgba(255, 92, 138, 0.46)',
    checkBadgeBg: 'rgba(255, 92, 138, 0.18)',
    checkBadgeText: '#FFB4C9',
    whitePieceFill: '#F2F6FF',
    whitePieceStroke: '#0E1747',
    whitePieceAccent: '#A8C0FF',
    blackPieceFill: '#0B1238',
    blackPieceStroke: '#78DFFF',
    blackPieceDetail: '#84A4FF',
    panelBg: '#121C54',
    panelBorder: '#2E46A6',
    textPrimary: '#F0F4FF',
    textSecondary: '#C2CEF2',
    accentText: '#78DFFF',
    buttonBg: '#4169E1',
    buttonText: '#FFFFFF',
    buttonHoverBg: '#587FF0',
    secondaryBtnBg: '#192978',
    secondaryBtnBorder: '#3E5FD0',
    secondaryBtnText: '#F0F4FF',
    discoveryBg: 'linear-gradient(135deg, #152164 0%, #1C2E82 100%)',
    discoveryBorder: '#78DFFF',
    discoveryQuote: '#F4F8FF',
    discoverySub: '#78DFFF',
  },
  'minty-pop': {
    name: 'Minty Pop',
    frameBg: '#DDF7EE',
    frameBorder: '#6BB89F',
    frameShadow:
      '0 20px 42px -12px rgba(38, 61, 54, 0.18), 0 8px 20px -6px rgba(107, 184, 159, 0.2)',
    coordText: '#3A5E52',
    lightSquare: '#F4FFFA',
    darkSquare: '#8FD6BC',
    selectedSquare: 'rgba(56, 124, 104, 0.24)',
    selectedRing: '#265F4F',
    lastMoveOverlay: 'rgba(244, 191, 214, 0.34)',
    legalDot: 'rgba(34, 84, 70, 0.6)',
    captureRing: '#C84B76',
    checkGlow: 'rgba(220, 76, 118, 0.4)',
    checkBadgeBg: '#FFEAF0',
    checkBadgeText: '#9D264E',
    whitePieceFill: '#FFFFFF',
    whitePieceStroke: '#223C34',
    whitePieceAccent: '#BCECDD',
    blackPieceFill: '#24453B',
    blackPieceStroke: '#152B24',
    blackPieceDetail: '#B8ECDA',
    panelBg: '#F4FFFA',
    panelBorder: '#A9DFCA',
    textPrimary: '#223C34',
    textSecondary: '#476359',
    accentText: '#2C7D67',
    buttonBg: '#387C68',
    buttonText: '#F4FFFA',
    buttonHoverBg: '#275E4E',
    secondaryBtnBg: '#E0F7EE',
    secondaryBtnBorder: '#97D4BE',
    secondaryBtnText: '#223C34',
    discoveryBg: 'linear-gradient(135deg, #F4FFFA 0%, #E0F7EE 55%, #FBEBF2 100%)',
    discoveryBorder: '#55A68C',
    discoveryQuote: '#223C34',
    discoverySub: '#2C7D67',
  },
};
