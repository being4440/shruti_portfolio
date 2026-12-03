import * as THREE from 'three';

export type FragmentShapeKind =
  | 'tri-a'
  | 'tri-b'
  | 'quad-fold'
  | 'poly-shard';

export interface SampledFragmentSpec {
  id: number;
  kind: 'heading' | 'card' | 'pill' | 'image' | 'butterfly' | 'ui';
  shapeKind: FragmentShapeKind;
  /** Normalized device center coordinates in [-1..1] */
  ndcX: number;
  ndcY: number;
  /** Compact cell viewport fraction (clamped small so no large flat slabs exist) */
  fracW: number;
  fracH: number;
  /** Atlas tile index (0..15) */
  tileIndex: number;
  /** Lavender-harmonized paper tint per fragment */
  tintColor: THREE.Color;
  /** Layer Z bias in viewport plane before detachment */
  depthBias: number;
  /** Deterministic pseudo-random seed in [0, 1) */
  seed: number;
}

export interface PortfolioSnapshotCapture {
  fragments: SampledFragmentSpec[];
  atlasTexture: THREE.CanvasTexture;
}

const LAVENDER_FRAGMENT_TONES = [
  '#E9E1F5',
  '#D9C5E9',
  '#B99AD9',
  '#A98ACB',
  '#9275B8',
  '#76518F',
];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function hash01(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Samples visible DOM elements in and around the active viewport and subdivides
 * every large card, heading, image, and surface into a compact mosaic of small,
 * individually transformable paper fragments (never giant rectangular sheets).
 */
export function capturePortfolioSnapshot(
  palette: {
    paperBase: string;
    paperSurface: string;
    paperElevated: string;
    accent: string;
    accentSoft: string;
    ink: string;
    inkSecondary: string;
    border: string;
  },
  maxAnisotropy: number,
): PortfolioSnapshotCapture {
  const vw = Math.max(320, window.innerWidth);
  const vh = Math.max(320, window.innerHeight);

  const fragments: SampledFragmentSpec[] = [];
  const textSnippets: string[] = [];
  const cardSnapshots: Array<{title: string; body: string}> = [];

  const mainEl = document.querySelector('main');
  const candidates = mainEl
    ? Array.from(
        mainEl.querySelectorAll<HTMLElement>(
          'h1, h2, h3, p, .stationery-card, .glass-lavender, .glass-blush, .glass-ivory, .glass-pill, button, a, footer, img, canvas',
        ),
      )
    : [];

  let fragId = 0;
  const maxFragments = 260;
  const shapes: FragmentShapeKind[] = [
    'tri-a',
    'quad-fold',
    'tri-b',
    'poly-shard',
  ];

  // Collect real text/card content first & subdivide visible elements into small cells
  for (const el of candidates) {
    if (el.closest('[data-paper-universe-ignore="true"]')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 16 || rect.height < 10) continue;
    if (rect.bottom < -vh * 0.15 || rect.top > vh * 1.15) continue;

    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') continue;

    const tag = el.tagName.toLowerCase();
    const isCard =
      el.classList.contains('stationery-card') ||
      el.classList.contains('glass-lavender') ||
      el.classList.contains('glass-blush') ||
      el.classList.contains('glass-ivory') ||
      tag === 'footer';
    const isPill = el.classList.contains('glass-pill');
    const isImage = tag === 'img' || tag === 'canvas';
    const isHeading = tag === 'h1' || tag === 'h2' || tag === 'h3';

    const rawText = (el.innerText || '').trim().replace(/\s+/g, ' ');
    if (rawText && textSnippets.length < 32) {
      textSnippets.push(rawText.slice(0, 64));
    }
    if (isCard && cardSnapshots.length < 12) {
      const hEl = el.querySelector('h1, h2, h3, h4');
      const pEl = el.querySelector('p');
      cardSnapshots.push({
        title: (hEl?.textContent || rawText.slice(0, 28) || 'Portfolio').trim(),
        body: (pEl?.textContent || rawText.slice(0, 84) || '').trim(),
      });
    }

    if (fragments.length >= maxFragments) continue;

    // Subdivide element bounding box into compact mosaic cells (~72-96px max)
    const targetCellPx = isCard ? 88 : isHeading ? 68 : 64;
    const cols = clamp(Math.round(rect.width / targetCellPx), 1, 5);
    const rows = clamp(Math.round(rect.height / targetCellPx), 1, 4);

    // Avoid over-saturating if many child nodes overlap a card
    const maxCellsHere = isCard ? 12 : isHeading ? 5 : 4;
    let addedHere = 0;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (fragments.length >= maxFragments || addedHere >= maxCellsHere) break;

        const cellX = rect.left + ((c + 0.5) / cols) * rect.width;
        const cellY = rect.top + ((r + 0.5) / rows) * rect.height;
        const cellW = rect.width / cols;
        const cellH = rect.height / rows;

        // Keep cell compact & aspect-balanced (never long thin strips or slabs)
        const clampedW = clamp(cellW / vw, 0.032, 0.078);
        const clampedH = clamp(cellH / vh, 0.036, 0.088);

        const ndcX = clamp(cellX / vw, 0.02, 0.98) * 2 - 1;
        const ndcY = -(clamp(cellY / vh, 0.02, 0.98) * 2 - 1);

        const seed = hash01(fragId + 1);
        const toneHex =
          LAVENDER_FRAGMENT_TONES[fragId % LAVENDER_FRAGMENT_TONES.length];

        fragments.push({
          id: fragId++,
          kind: isImage
            ? 'image'
            : isHeading
              ? 'heading'
              : isPill
                ? 'pill'
                : isCard
                  ? 'card'
                  : 'ui',
          shapeKind: shapes[fragId % shapes.length],
          ndcX,
          ndcY,
          fracW: clampedW,
          fracH: clampedH,
          tileIndex: fragId % 16,
          tintColor: new THREE.Color(toneHex),
          depthBias: (seed - 0.5) * 0.25,
          seed,
        });
        addedHere++;
      }
    }
  }

  // Ensure full dense 3D distribution (~240 compact fragments minimum) across screen perimeter
  // so collapse bursts from all edges cleanly regardless of scroll position
  const targetMinFrags = 220;
  let fillIdx = 0;
  while (fragments.length < targetMinFrags) {
    const s1 = hash01(fillIdx * 13 + 7);
    const s2 = hash01(fillIdx * 29 + 19);
    const s3 = hash01(fillIdx * 41 + 3);
    const toneHex =
      LAVENDER_FRAGMENT_TONES[
        (fragments.length + fillIdx) % LAVENDER_FRAGMENT_TONES.length
      ];
    fragments.push({
      id: fragId++,
      kind: fillIdx % 5 === 0 ? 'butterfly' : 'ui',
      shapeKind: shapes[fragId % shapes.length],
      ndcX: (s1 - 0.5) * 1.85,
      ndcY: (s2 - 0.5) * 1.85,
      fracW: 0.034 + s3 * 0.036,
      fracH: 0.038 + s1 * 0.042,
      tileIndex: fragId % 16,
      tintColor: new THREE.Color(toneHex),
      depthBias: (s3 - 0.5) * 0.35,
      seed: s3,
    });
    fillIdx++;
  }

  // Paint 1024x1024 4x4 Printed Lavender Portfolio Atlas
  const fallbackSnippets = [
    'SHRUTI AWASTHI',
    'Beyond the Expected',
    'A little bit of strategy. A lot of curiosity.',
    'Chikitsa Pravah · XGBoost',
    'Eternal Kaleidoscope',
    'CosmIQ / Orbitra',
    'Tower of Hanoi · WebAssembly',
    'UpCycle Connect · FastAPI',
    'AURA · Full-Stack MERN',
    'SmartBin · IoT Systems',
    'TravWay 360 · 3D',
    'VESIT Mumbai · B.Tech IT',
    'Exploration before specialisation',
    'Inter-VES Chess Winner',
    'Origami Geometry',
    'What if we folded it all away?',
  ];
  const lines = [...textSnippets, ...fallbackSnippets];

  const atlasSize = 1024;
  const tileSize = atlasSize / 4;
  const canvas = document.createElement('canvas');
  canvas.width = atlasSize;
  canvas.height = atlasSize;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#E9E1F5';
  ctx.fillRect(0, 0, atlasSize, atlasSize);

  const portraitImg = document.querySelector<HTMLImageElement>(
    '.profile-portrait img',
  );
  const butterflyCanvas = document.querySelector<HTMLCanvasElement>(
    '.origami-butterfly-stage canvas',
  );

  for (let tile = 0; tile < 16; tile++) {
    const col = tile % 4;
    const row = Math.floor(tile / 4);
    const ox = col * tileSize;
    const oy = row * tileSize;

    ctx.save();
    ctx.beginPath();
    ctx.rect(ox, oy, tileSize, tileSize);
    ctx.clip();

    const baseBg = LAVENDER_FRAGMENT_TONES[tile % 3]; // #E9E1F5, #D9C5E9, #B99AD9
    ctx.fillStyle = baseBg;
    ctx.fillRect(ox, oy, tileSize, tileSize);

    // Subtle paper creases & typography fragments on rich lavender cardstock
    ctx.strokeStyle = 'rgba(118, 81, 143, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(ox + 6, oy + 6, tileSize - 12, tileSize - 12);

    ctx.beginPath();
    ctx.moveTo(ox + 16, oy + 44);
    ctx.lineTo(ox + tileSize - 16, oy + 44);
    ctx.stroke();

    if (tile === 13 && portraitImg && portraitImg.complete && portraitImg.naturalWidth > 0) {
      try {
        ctx.globalAlpha = 0.72;
        ctx.drawImage(portraitImg, ox + 22, oy + 22, tileSize - 44, tileSize - 44);
        ctx.globalAlpha = 1;
      } catch {
        // Ignore
      }
    } else if (tile === 14 && butterflyCanvas && butterflyCanvas.width > 0) {
      try {
        ctx.globalAlpha = 0.85;
        ctx.drawImage(butterflyCanvas, ox + 16, oy + 16, tileSize - 32, tileSize - 32);
        ctx.globalAlpha = 1;
      } catch {
        // Ignore
      }
    } else {
      const snap = cardSnapshots[tile % Math.max(1, cardSnapshots.length)];
      ctx.fillStyle = '#76518F';
      ctx.font = '600 12px "DM Sans", sans-serif';
      ctx.fillText(`0${((tile % 9) + 1)} · ARCHIVE`, ox + 18, oy + 32);

      ctx.fillStyle = '#30243D';
      ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
      const titleText =
        snap && tile < 10
          ? snap.title.slice(0, 20)
          : lines[tile % lines.length].slice(0, 20);
      ctx.fillText(titleText, ox + 18, oy + 78);

      ctx.fillStyle = '#4A385C';
      ctx.font = '400 13px "DM Sans", sans-serif';
      const bodyStr =
        (snap && tile < 10 ? snap.body : lines[(tile + 3) % lines.length]) ||
        'Strategy · Curiosity · Geometry';
      const words = bodyStr.split(' ');
      let lineBuf = '';
      let lineY = oy + 110;
      for (const word of words) {
        const test = lineBuf ? `${lineBuf} ${word}` : word;
        if (ctx.measureText(test).width > tileSize - 36) {
          ctx.fillText(lineBuf, ox + 18, lineY);
          lineBuf = word;
          lineY += 18;
          if (lineY > oy + 215) break;
        } else {
          lineBuf = test;
        }
      }
      if (lineBuf && lineY <= oy + 215) {
        ctx.fillText(lineBuf, ox + 18, lineY);
      }
    }

    // Diagonal fold shading crease across tile
    const creaseGrad = ctx.createLinearGradient(ox, oy, ox + tileSize, oy + tileSize);
    creaseGrad.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
    creaseGrad.addColorStop(0.49, 'rgba(255, 255, 255, 0.0)');
    creaseGrad.addColorStop(0.51, 'rgba(48, 36, 61, 0.09)');
    creaseGrad.addColorStop(1, 'rgba(255, 255, 255, 0.04)');
    ctx.fillStyle = creaseGrad;
    ctx.fillRect(ox, oy, tileSize, tileSize);

    ctx.restore();
  }

  // Keep subtle palette reference used cleanly
  void palette;

  const atlasTexture = new THREE.CanvasTexture(canvas);
  atlasTexture.colorSpace = THREE.SRGBColorSpace;
  atlasTexture.wrapS = THREE.ClampToEdgeWrapping;
  atlasTexture.wrapT = THREE.ClampToEdgeWrapping;
  atlasTexture.anisotropy = maxAnisotropy;
  atlasTexture.needsUpdate = true;

  return {
    fragments,
    atlasTexture,
  };
}
