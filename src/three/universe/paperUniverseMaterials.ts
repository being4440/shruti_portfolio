import * as THREE from 'three';
import type {PortfolioTheme} from '../../context/ThemeContext';

export interface UniverseThemePalette {
  bgHex: string;
  bgSecondaryHex: string;
  fogHex: string;
  paperBase: string;
  paperSurface: string;
  paperElevated: string;
  accent: string;
  accentSoft: string;
  accentWarm: string;
  ink: string;
  inkSecondary: string;
  border: string;
  keyLightHex: string;
  fillSkyHex: string;
  fillGroundHex: string;
  rimLightHex: string;
  portalSpaceColor: string;
  portalCreativeColor: string;
  portalEngineeringColor: string;
  threadColor: string;
  particleColor: string;
  shadowColor: string;
  isDark: boolean;
}

/**
 * Background & atmospheric lighting reflections match the active theme while
 * the crumpled 3D paper ball itself consistently honors the rich Lavender palette.
 */
export const UNIVERSE_PALETTES: Record<PortfolioTheme, UniverseThemePalette> = {
  lavender: {
    bgHex: '#E9E1F5',
    bgSecondaryHex: '#DDD0EF',
    fogHex: '#E6DCF4',
    paperBase: '#E9E1F5',
    paperSurface: '#D9C5E9',
    paperElevated: '#B99AD9',
    accent: '#76518F',
    accentSoft: '#A98ACB',
    accentWarm: '#D9C5E9',
    ink: '#30243D',
    inkSecondary: '#594B68',
    border: '#B99AD9',
    keyLightHex: '#FFF9FC',
    fillSkyHex: '#F4ECFA',
    fillGroundHex: '#B99AD9',
    rimLightHex: '#C18ACF',
    portalSpaceColor: '#76518F',
    portalCreativeColor: '#C18ACF',
    portalEngineeringColor: '#9275B8',
    threadColor: '#9275B8',
    particleColor: '#76518F',
    shadowColor: '#30243D',
    isDark: false,
  },
  'midnight-ocean': {
    bgHex: '#080D2B',
    bgSecondaryHex: '#101644',
    fogHex: '#0A1033',
    paperBase: '#E9E1F5',
    paperSurface: '#D9C5E9',
    paperElevated: '#B99AD9',
    accent: '#84A4FF',
    accentSoft: '#4169E1',
    accentWarm: '#A8C0FF',
    ink: '#F0F4FF',
    inkSecondary: '#C2CEF2',
    border: '#2B3E94',
    // Studio key light illuminates the lavender paper ball clearly while rim/fill cast subtle Persian-blue reflections
    keyLightHex: '#F6F4FF',
    fillSkyHex: '#9EB8FF',
    fillGroundHex: '#151F5C',
    rimLightHex: '#4169E1',
    portalSpaceColor: '#84A4FF',
    portalCreativeColor: '#A8C0FF',
    portalEngineeringColor: '#4169E1',
    threadColor: '#4169E1',
    particleColor: '#A8C0FF',
    shadowColor: '#020412',
    isDark: true,
  },
  'minty-pop': {
    bgHex: '#E8FFF5',
    bgSecondaryHex: '#D5F5E8',
    fogHex: '#E3FCF1',
    paperBase: '#E9E1F5',
    paperSurface: '#D9C5E9',
    paperElevated: '#B99AD9',
    accent: '#387C68',
    accentSoft: '#91DDD9',
    accentWarm: '#A9E8CB',
    ink: '#263D36',
    inkSecondary: '#4D665C',
    border: '#91DDD9',
    // Warm soft studio key + subtle mint and aqua ambient reflections onto the lavender paper ball
    keyLightHex: '#FFFDF8',
    fillSkyHex: '#DDF7EE',
    fillGroundHex: '#91DDD9',
    rimLightHex: '#A9E8CB',
    portalSpaceColor: '#387C68',
    portalCreativeColor: '#D47AA6',
    portalEngineeringColor: '#4C7FB8',
    threadColor: '#387C68',
    particleColor: '#387C68',
    shadowColor: '#263D36',
    isDark: false,
  },
};

export interface UniverseMaterialBundle {
  crumpledBallCoreMat: THREE.MeshPhysicalMaterial;
  crumpledBallLayerMat: THREE.MeshPhysicalMaterial;
  crumpledBallDeepMat: THREE.MeshPhysicalMaterial;
  fragmentMat: THREE.MeshPhysicalMaterial;
  creaseEdgeMat: THREE.LineBasicMaterial;
  contactShadowTexture: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

function createCardstockMaps(maxAnisotropy: number) {
  const size = 256;
  let seed = 918273;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const heightField = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const wave = Math.sin((y / size) * Math.PI * 32) * 0.12;
    for (let x = 0; x < size; x++) {
      const fine = (nextRand() - 0.5) * 0.58;
      const cross = Math.sin((x / size) * Math.PI * 24) * 0.09;
      heightField[y * size + x] = 0.5 + wave + cross + fine;
    }
  }

  // Micro-fiber normal map
  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const nCtx = normalCanvas.getContext('2d')!;
  const nImg = nCtx.createImageData(size, size);
  const strength = 2.15;
  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const dx = (heightField[y * size + xp] - heightField[y * size + xm]) * strength;
      const dy = (heightField[yp * size + x] - heightField[ym * size + x]) * strength;
      const len = Math.hypot(-dx, -dy, 1);
      const idx = (y * size + x) * 4;
      nImg.data[idx] = Math.round(((-dx / len) * 0.5 + 0.5) * 255);
      nImg.data[idx + 1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255);
      nImg.data[idx + 2] = Math.round(((1 / len) * 0.5 + 0.5) * 255);
      nImg.data[idx + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0);

  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(3.5, 3.5);
  normalMap.anisotropy = maxAnisotropy;

  // Matte cotton roughness map
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const c = Math.max(198, Math.min(248, Math.round(218 + (heightField[i] - 0.5) * 38)));
    rImg.data[i * 4] = c;
    rImg.data[i * 4 + 1] = c;
    rImg.data[i * 4 + 2] = c;
    rImg.data[i * 4 + 3] = 255;
  }
  rCtx.putImageData(rImg, 0, 0);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3.5, 3.5);
  roughnessMap.anisotropy = maxAnisotropy;

  return {normalMap, roughnessMap};
}

function createContactShadowTexture(shadowHex: string, isDark: boolean) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = new THREE.Color(shadowHex);
  const r = Math.round(c.r * 255);
  const g = Math.round(c.g * 255);
  const b = Math.round(c.b * 255);

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    6,
    size / 2,
    size / 2,
    size / 2,
  );
  const maxAlpha = isDark ? 0.44 : 0.18;
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${maxAlpha})`);
  grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${maxAlpha * 0.42})`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createUniverseMaterialBundle(
  theme: PortfolioTheme,
  atlasTexture: THREE.CanvasTexture,
  maxAnisotropy: number,
): UniverseMaterialBundle {
  const palette = UNIVERSE_PALETTES[theme] ?? UNIVERSE_PALETTES.lavender;
  const {normalMap, roughnessMap} = createCardstockMaps(maxAnisotropy);
  const contactShadowTexture = createContactShadowTexture(
    palette.shadowColor,
    palette.isDark,
  );

  // Reflected sheen tint matches the active environment subtly (lavender, royal blue, or aqua/mint)
  const envSheenHex =
    theme === 'midnight-ocean'
      ? '#9BB6FF'
      : theme === 'minty-pop'
        ? '#A9E8CB'
        : '#D9C5E9';

  // Core sculpted crumpled lavender paper material (vertexColors + printed atlas subtle grain)
  const crumpledBallCoreMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    map: atlasTexture,
    normalMap,
    normalScale: new THREE.Vector2(0.36, 0.36),
    roughnessMap,
    roughness: 0.9,
    metalness: 0.0,
    sheen: 0.32,
    sheenRoughness: 0.85,
    sheenColor: new THREE.Color(envSheenHex),
    envMapIntensity: theme === 'midnight-ocean' ? 0.68 : 0.62,
    flatShading: true,
    side: THREE.DoubleSide,
  });

  // Outer folded overlapping lavender cardstock flaps
  const crumpledBallLayerMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    map: atlasTexture,
    normalMap,
    normalScale: new THREE.Vector2(0.32, 0.32),
    roughnessMap,
    roughness: 0.86,
    metalness: 0.0,
    sheen: 0.38,
    sheenRoughness: 0.82,
    sheenColor: new THREE.Color(envSheenHex),
    envMapIntensity: theme === 'midnight-ocean' ? 0.74 : 0.66,
    flatShading: true,
    side: THREE.DoubleSide,
  });

  // Slightly deeper tucked valley facets
  const crumpledBallDeepMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#B99AD9'),
    normalMap,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughnessMap,
    roughness: 0.92,
    metalness: 0.0,
    sheen: 0.25,
    sheenColor: new THREE.Color(envSheenHex),
    envMapIntensity: 0.55,
    flatShading: true,
    side: THREE.DoubleSide,
  });

  // Individual disintegrating compact fragments
  const fragmentMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: atlasTexture,
    normalMap,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap,
    roughness: 0.86,
    metalness: 0.0,
    sheen: 0.32,
    sheenRoughness: 0.84,
    sheenColor: new THREE.Color(envSheenHex),
    envMapIntensity: 0.65,
    flatShading: true,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 1,
  });

  // Subtle dark-plum fold-edge definition so sharp paper creases read crisply
  const creaseEdgeMat = new THREE.LineBasicMaterial({
    color: new THREE.Color('#76518F'),
    transparent: true,
    opacity: palette.isDark ? 0.26 : 0.2,
  });

  return {
    crumpledBallCoreMat,
    crumpledBallLayerMat,
    crumpledBallDeepMat,
    fragmentMat,
    creaseEdgeMat,
    contactShadowTexture,
    normalMap,
    roughnessMap,
    dispose: () => {
      crumpledBallCoreMat.dispose();
      crumpledBallLayerMat.dispose();
      crumpledBallDeepMat.dispose();
      fragmentMat.dispose();
      creaseEdgeMat.dispose();
      contactShadowTexture.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}
