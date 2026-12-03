import * as THREE from 'three';
import type {PortfolioTheme} from '../context/ThemeContext';

export interface PaperMaterialSet {
  primaryWing: THREE.MeshPhysicalMaterial;
  lightFacet: THREE.MeshPhysicalMaterial;
  deepCrease: THREE.MeshPhysicalMaterial;
  blushFacet: THREE.MeshPhysicalMaterial;
  ivoryHighlight: THREE.MeshPhysicalMaterial;
  bodyDark: THREE.MeshPhysicalMaterial;
  bodySpine: THREE.MeshPhysicalMaterial;
  creaseLine: THREE.LineBasicMaterial;
  highlightLine: THREE.LineBasicMaterial;
  textures: THREE.Texture[];
}

interface ThemePaperPalette {
  primaryWing: number;
  lightFacet: number;
  deepCrease: number;
  blushFacet: number;
  ivoryHighlight: number;
  bodyDark: number;
  bodySpine: number;
  creaseLine: number;
  highlightLine: number;
  sheenColor: number;
}

const THEME_PALETTES: Record<PortfolioTheme, ThemePaperPalette> = {
  lavender: {
    primaryWing: 0xb99ad9,
    lightFacet: 0xe8d9f5,
    deepCrease: 0x9275b8,
    blushFacet: 0xd9a6d6,
    ivoryHighlight: 0xf4ecfa,
    bodyDark: 0x594b68,
    bodySpine: 0x76518f,
    creaseLine: 0x76518f,
    highlightLine: 0xf4ecfa,
    sheenColor: 0xc18acf,
  },
  'midnight-ocean': {
    primaryWing: 0x4169e1,
    lightFacet: 0x84a4ff,
    deepCrease: 0x192c82,
    blushFacet: 0x6b8df2,
    ivoryHighlight: 0xdce6ff,
    bodyDark: 0x0b1238,
    bodySpine: 0x2e4eb8,
    creaseLine: 0x080d2b,
    highlightLine: 0xc8d8ff,
    sheenColor: 0xa8c0ff,
  },
  'minty-pop': {
    primaryWing: 0xa9e8cb,
    lightFacet: 0xa9d9f5,
    deepCrease: 0x91ddd9,
    blushFacet: 0xf4bfd6,
    ivoryHighlight: 0xffe49a,
    bodyDark: 0x263d36,
    bodySpine: 0x387c68,
    creaseLine: 0x387c68,
    highlightLine: 0xf4fffa,
    sheenColor: 0xd1b9ef,
  },
};

/**
 * Generates seamless procedural cardstock textures (albedo grain, micro-fiber
 * normal map, and matte roughness map) on offscreen HTML5 canvases.
 */
function createCardstockTextures(maxAnisotropy: number) {
  const size = 256;

  // Deterministic pseudo-random helper so paper grain never flickers across mounts
  let seed = 133742;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Height field for micro-pulp + subtle laid cardstock ridges
  const heightField = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const laidWave = Math.sin((y / size) * Math.PI * 36) * 0.14;
    for (let x = 0; x < size; x++) {
      const fineNoise = (nextRand() - 0.5) * 0.52;
      const crossFiber = Math.sin((x / size) * Math.PI * 24) * 0.08;
      heightField[y * size + x] = 0.5 + laidWave + crossFiber + fineNoise;
    }
  }

  // 1. Albedo / subtle cotton fiber texture (multiplied against material.color)
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const albedoCtx = albedoCanvas.getContext('2d')!;
  const albedoImg = albedoCtx.createImageData(size, size);

  for (let i = 0; i < size * size; i++) {
    const h = heightField[i];
    const shade = Math.round(238 + (h - 0.5) * 26);
    const clamped = Math.max(218, Math.min(255, shade));
    albedoImg.data[i * 4] = clamped;
    albedoImg.data[i * 4 + 1] = clamped;
    albedoImg.data[i * 4 + 2] = Math.min(255, clamped + 2);
    albedoImg.data[i * 4 + 3] = 255;
  }
  albedoCtx.putImageData(albedoImg, 0, 0);

  // Add ultra-fine cotton paper fibers
  albedoCtx.lineWidth = 0.7;
  for (let f = 0; f < 420; f++) {
    const x = nextRand() * size;
    const y = nextRand() * size;
    const angle = nextRand() * Math.PI * 2;
    const len = 3 + nextRand() * 9;
    const lightFiber = nextRand() > 0.45;
    albedoCtx.strokeStyle = lightFiber
      ? 'rgba(255, 255, 255, 0.22)'
      : 'rgba(130, 115, 155, 0.12)';
    albedoCtx.beginPath();
    albedoCtx.moveTo(x, y);
    albedoCtx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    albedoCtx.stroke();
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2.5, 2.5);
  map.anisotropy = maxAnisotropy;

  // 2. Normal Map from cardstock height field
  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const normalCtx = normalCanvas.getContext('2d')!;
  const normalImg = normalCtx.createImageData(size, size);
  const strength = 1.65;

  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const dx = (heightField[y * size + xp] - heightField[y * size + xm]) * strength;
      const dy = (heightField[yp * size + x] - heightField[ym * size + x]) * strength;
      const len = Math.hypot(-dx, -dy, 1);
      const nx = (-dx / len) * 0.5 + 0.5;
      const ny = (-dy / len) * 0.5 + 0.5;
      const nz = (1 / len) * 0.5 + 0.5;
      const idx = (y * size + x) * 4;
      normalImg.data[idx] = Math.round(nx * 255);
      normalImg.data[idx + 1] = Math.round(ny * 255);
      normalImg.data[idx + 2] = Math.round(nz * 255);
      normalImg.data[idx + 3] = 255;
    }
  }
  normalCtx.putImageData(normalImg, 0, 0);

  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(2.5, 2.5);
  normalMap.anisotropy = maxAnisotropy;

  // 3. Matte Roughness Map (0.76 - 0.92 range when roughness = 1)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d')!;
  const roughImg = roughCtx.createImageData(size, size);

  for (let i = 0; i < size * size; i++) {
    const val = Math.round(202 + (heightField[i] - 0.5) * 42);
    const c = Math.max(180, Math.min(244, val));
    roughImg.data[i * 4] = c;
    roughImg.data[i * 4 + 1] = c;
    roughImg.data[i * 4 + 2] = c;
    roughImg.data[i * 4 + 3] = 255;
  }
  roughCtx.putImageData(roughImg, 0, 0);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2.5, 2.5);
  roughnessMap.anisotropy = maxAnisotropy;

  return {map, normalMap, roughnessMap};
}

export function createPaperMaterialSet(
  initialTheme: PortfolioTheme,
  maxAnisotropy: number,
): PaperMaterialSet {
  const palette = THEME_PALETTES[initialTheme] ?? THEME_PALETTES.lavender;
  const {map, normalMap, roughnessMap} = createCardstockTextures(maxAnisotropy);

  const makeCardstock = (
    color: number,
    roughness: number,
    sheen: number,
    normalScale = 0.24,
  ) =>
    new THREE.MeshPhysicalMaterial({
      color,
      map,
      normalMap,
      normalScale: new THREE.Vector2(normalScale, normalScale),
      roughnessMap,
      roughness,
      metalness: 0.0,
      sheen,
      sheenRoughness: 0.82,
      sheenColor: new THREE.Color(palette.sheenColor),
      envMapIntensity: 0.72,
      flatShading: false,
    });

  return {
    primaryWing: makeCardstock(palette.primaryWing, 0.88, 0.36, 0.24),
    lightFacet: makeCardstock(palette.lightFacet, 0.82, 0.42, 0.22),
    deepCrease: makeCardstock(palette.deepCrease, 0.92, 0.28, 0.26),
    blushFacet: makeCardstock(palette.blushFacet, 0.85, 0.38, 0.23),
    ivoryHighlight: makeCardstock(palette.ivoryHighlight, 0.78, 0.45, 0.2),
    bodyDark: makeCardstock(palette.bodyDark, 0.65, 0.22, 0.18),
    bodySpine: makeCardstock(palette.bodySpine, 0.72, 0.3, 0.2),
    creaseLine: new THREE.LineBasicMaterial({
      color: palette.creaseLine,
      transparent: true,
      opacity: 0.34,
    }),
    highlightLine: new THREE.LineBasicMaterial({
      color: palette.highlightLine,
      transparent: true,
      opacity: 0.45,
    }),
    textures: [map, normalMap, roughnessMap],
  };
}

export function applyThemeToPaperMaterials(
  materials: PaperMaterialSet,
  theme: PortfolioTheme,
) {
  const p = THEME_PALETTES[theme] ?? THEME_PALETTES.lavender;
  materials.primaryWing.color.setHex(p.primaryWing);
  materials.lightFacet.color.setHex(p.lightFacet);
  materials.deepCrease.color.setHex(p.deepCrease);
  materials.blushFacet.color.setHex(p.blushFacet);
  materials.ivoryHighlight.color.setHex(p.ivoryHighlight);
  materials.bodyDark.color.setHex(p.bodyDark);
  materials.bodySpine.color.setHex(p.bodySpine);
  materials.creaseLine.color.setHex(p.creaseLine);
  materials.highlightLine.color.setHex(p.highlightLine);

  const sheenTargets = [
    materials.primaryWing,
    materials.lightFacet,
    materials.deepCrease,
    materials.blushFacet,
    materials.ivoryHighlight,
    materials.bodyDark,
    materials.bodySpine,
  ];
  for (const mat of sheenTargets) {
    mat.sheenColor.setHex(p.sheenColor);
  }
}

export function disposePaperMaterialSet(materials: PaperMaterialSet) {
  materials.primaryWing.dispose();
  materials.lightFacet.dispose();
  materials.deepCrease.dispose();
  materials.blushFacet.dispose();
  materials.ivoryHighlight.dispose();
  materials.bodyDark.dispose();
  materials.bodySpine.dispose();
  materials.creaseLine.dispose();
  materials.highlightLine.dispose();
  for (const tex of materials.textures) {
    tex.dispose();
  }
}
