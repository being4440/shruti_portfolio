import * as THREE from 'three';
import type {FragmentShapeKind} from './domFragmentSampler';

const LAVENDER_HEX_PALETTE = [
  '#E9E1F5',
  '#D9C5E9',
  '#B99AD9',
  '#A98ACB',
  '#9275B8',
  '#76518F',
];

/**
 * Builds an independent compact 3D paper fragment BufferGeometry with exact
 * real-world width/height already baked into vertices (keeping mesh.scale = 1,1,1
 * so morph folding and rotations NEVER suffer from non-uniform axis stretching).
 *
 * Includes:
 * - Subtle physical paper thickness
 * - Atlas tile UVs (4x4 grid)
 * - Morph target 0: folds tightly along diagonal/center crease into a crisp origami shard
 */
export function createCompactPaperFragmentGeometry(
  shapeKind: FragmentShapeKind,
  tileIndex: number,
  width: number,
  height: number,
  thickness = 0.009,
): THREE.BufferGeometry {
  const col = tileIndex % 4;
  const row = Math.floor(tileIndex / 4);
  const u0 = col * 0.25 + 0.015;
  const u1 = (col + 1) * 0.25 - 0.015;
  const v1 = 1 - row * 0.25 - 0.015;
  const v0 = 1 - (row + 1) * 0.25 + 0.015;
  const uMid = (u0 + u1) * 0.5;
  const vMid = (v0 + v1) * 0.5;

  const hw = width * 0.5;
  const hh = height * 0.5;
  const halfT = thickness * 0.5;

  const positions: number[] = [];
  const morphPos: number[] = [];
  const uvs: number[] = [];

  const pushDoubleTri = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    ma: [number, number, number],
    mb: [number, number, number],
    mc: [number, number, number],
    uva: [number, number],
    uvb: [number, number],
    uvc: [number, number],
  ) => {
    // Front face
    positions.push(a[0], a[1], a[2] + halfT, b[0], b[1], b[2] + halfT, c[0], c[1], c[2] + halfT);
    morphPos.push(ma[0], ma[1], ma[2] + halfT, mb[0], mb[1], mb[2] + halfT, mc[0], mc[1], mc[2] + halfT);
    uvs.push(uva[0], uva[1], uvb[0], uvb[1], uvc[0], uvc[1]);

    // Back face
    positions.push(a[0], a[1], a[2] - halfT, c[0], c[1], c[2] - halfT, b[0], b[1], b[2] - halfT);
    morphPos.push(ma[0], ma[1], ma[2] - halfT, mc[0], mc[1], mc[2] - halfT, mb[0], mb[1], mb[2] - halfT);
    uvs.push(uva[0], uva[1], uvc[0], uvc[1], uvb[0], uvb[1]);
  };

  if (shapeKind === 'tri-a' || shapeKind === 'tri-b') {
    // Two triangular halves forming an asymmetric folded quadrilateral / split triangle
    const flip = shapeKind === 'tri-b' ? -1 : 1;
    const p0: [number, number, number] = [-hw * flip, hh, 0];
    const p1: [number, number, number] = [hw * 0.88 * flip, hh * 0.72, 0];
    const p2: [number, number, number] = [hw * flip, -hh, 0];
    const p3: [number, number, number] = [-hw * 0.76 * flip, -hh * 0.85, 0];

    const m0: [number, number, number] = [-hw * 0.45 * flip, hh * 0.75, hw * 0.55];
    const m1: [number, number, number] = [hw * 0.48 * flip, hh * 0.58, -hw * 0.16];
    const m2: [number, number, number] = [hw * 0.42 * flip, -hh * 0.72, hw * 0.58];
    const m3: [number, number, number] = [-hw * 0.35 * flip, -hh * 0.65, -hw * 0.12];

    pushDoubleTri(p0, p3, p1, m0, m3, m1, [u0, v1], [u0, v0], [u1, v1]);
    if (shapeKind === 'tri-a') {
      pushDoubleTri(p1, p3, p2, m1, m3, m2, [u1, v1], [u0, v0], [u1, v0]);
    }
  } else if (shapeKind === 'poly-shard') {
    // 5-vertex polygonal paper shard with central ridge crease
    const center: [number, number, number] = [0, 0, 0];
    const mCenter: [number, number, number] = [0, 0, -Math.min(hw, hh) * 0.35];
    const ring: Array<[number, number, number]> = [
      [-hw * 0.82, hh * 0.62, 0],
      [hw * 0.25, hh * 0.95, 0],
      [hw * 0.92, hh * 0.1, 0],
      [hw * 0.52, -hh * 0.88, 0],
      [-hw * 0.74, -hh * 0.56, 0],
    ];
    const mRing: Array<[number, number, number]> = [
      [-hw * 0.42, hh * 0.4, hw * 0.46],
      [hw * 0.18, hh * 0.64, hw * 0.38],
      [hw * 0.5, hh * 0.05, hw * 0.52],
      [hw * 0.28, -hh * 0.52, hw * 0.42],
      [-hw * 0.38, -hh * 0.35, hw * 0.44],
    ];
    const ringUV: Array<[number, number]> = [
      [u0, v1],
      [uMid, v1],
      [u1, vMid],
      [u1, v0],
      [u0, v0],
    ];
    for (let i = 0; i < ring.length; i++) {
      const next = (i + 1) % ring.length;
      pushDoubleTri(
        center,
        ring[i],
        ring[next],
        mCenter,
        mRing[i],
        mRing[next],
        [uMid, vMid],
        ringUV[i],
        ringUV[next],
      );
    }
  } else {
    // 'quad-fold': 3x2 grid creased cleanly along central vertical fold line
    const basePts: Array<[number, number, number]> = [
      [-hw, hh, 0],
      [0, hh, 0],
      [hw, hh, 0],
      [-hw, -hh, 0],
      [0, -hh, 0],
      [hw, -hh, 0],
    ];
    const foldLift = Math.max(hw, hh) * 0.62;
    const foldedPts: Array<[number, number, number]> = [
      [-hw * 0.48, hh * 0.82, foldLift],
      [0, hh * 0.9, -foldLift * 0.22],
      [hw * 0.48, hh * 0.82, foldLift],
      [-hw * 0.52, -hh * 0.82, foldLift * 0.9],
      [0, -hh * 0.9, -foldLift * 0.22],
      [hw * 0.52, -hh * 0.82, foldLift * 0.9],
    ];
    const baseUVs: Array<[number, number]> = [
      [u0, v1],
      [uMid, v1],
      [u1, v1],
      [u0, v0],
      [uMid, v0],
      [u1, v0],
    ];
    const addQuad = (i0: number, i1: number, i2: number, i3: number) => {
      pushDoubleTri(
        basePts[i0], basePts[i2], basePts[i1],
        foldedPts[i0], foldedPts[i2], foldedPts[i1],
        baseUVs[i0], baseUVs[i2], baseUVs[i1],
      );
      pushDoubleTri(
        basePts[i1], basePts[i2], basePts[i3],
        foldedPts[i1], foldedPts[i2], foldedPts[i3],
        baseUVs[i1], baseUVs[i2], baseUVs[i3],
      );
    };
    addQuad(0, 1, 3, 4);
    addQuad(1, 2, 4, 5);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.morphAttributes.position = [
    new THREE.Float32BufferAttribute(morphPos, 3),
  ];
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

export interface CrumpledBallAssembly {
  coreGeo: THREE.BufferGeometry;
  layerGeo: THREE.BufferGeometry;
  deepValleyGeo: THREE.BufferGeometry;
  creaseEdgeGeo: THREE.EdgesGeometry;
}

/**
 * Builds an intricate, compact (~1.04 units diameter) 3D hand-crumpled
 * lavender paper ball from three interlocking geometric layers:
 * 1) High-detail multi-crease crushed cardstock core (Icosahedron detail=4 sculpted across 38 intersecting crease planes + sharp valley pinches + ridge edges)
 * 2) 20 layered overlapping folded paper pleats/flaps tucked across crevices (showing paper edges, overlapping sheets, and real folded depth)
 * 3) Interior deep-valley facets giving ambient shadow contrast inside folds
 *
 * Includes morphTarget[0] on each layer for smooth unfolding back into constituent fragments on Restore.
 */
export function createHandCrumpledBallAssembly(
  radius = 0.51,
): CrumpledBallAssembly {
  const baseSphere = new THREE.IcosahedronGeometry(radius, 4).toNonIndexed();
  const basePos = baseSphere.attributes.position;

  interface CreasePlane {
    nx: number;
    ny: number;
    nz: number;
    offset: number;
    depth: number;
    sharpness: number;
  }

  let seed = 739152;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const planes: CreasePlane[] = [];
  const planeCount = 38;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < planeCount; i++) {
    const y = 1 - (i / (planeCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i + (rand() - 0.5) * 0.55;
    planes.push({
      nx: Math.cos(theta) * r,
      ny: y,
      nz: Math.sin(theta) * r,
      offset: (rand() - 0.5) * 0.42,
      depth: 0.08 + rand() * 0.11,
      sharpness: 0.045 + rand() * 0.035,
    });
  }

  // Watertight deterministic crumpled vertex displacement
  const displacedCache = new Map<
    string,
    {pos: THREE.Vector3; valleyDepth: number; dominant: number}
  >();

  const evalCrumpledPoint = (vx: number, vy: number, vz: number) => {
    const key = `${Math.round(vx * 1200)}_${Math.round(vy * 1200)}_${Math.round(vz * 1200)}`;
    const cached = displacedCache.get(key);
    if (cached) return cached;

    const dir = new THREE.Vector3(vx, vy, vz).normalize();

    let radial = radius;
    let nearestDist = 99;
    let secondNearestDist = 99;
    let dominant = 0;
    let maxProj = -99;

    for (let k = 0; k < planes.length; k++) {
      const p = planes[k];
      const dot = dir.x * p.nx + dir.y * p.ny + dir.z * p.nz;
      if (dot > maxProj) {
        maxProj = dot;
        dominant = k;
      }

      const dFold = Math.abs(dot - p.offset);
      if (dFold < nearestDist) {
        secondNearestDist = nearestDist;
        nearestDist = dFold;
      } else if (dFold < secondNearestDist) {
        secondNearestDist = dFold;
      }

      // Flatten/crush faces inward along opposing crease planes
      if (dot > 0.62) {
        radial -= (dot - 0.62) * p.depth * 1.18;
      }
    }

    // Crisp V-shaped valley indentation along crease intersections + raised angular ridges beside folds
    const valleyPinch = Math.exp(-Math.pow(nearestDist / 0.055, 2)) * 0.115;
    const secondaryPinch =
      Math.exp(-Math.pow(secondNearestDist / 0.065, 2)) * 0.055;
    const ridgeBoost =
      Math.sin(dominant * 2.41 + dir.x * 4.2) * 0.042 +
      Math.cos(dominant * 1.73 + dir.y * 3.8) * 0.038;

    const rFinal = Math.max(
      radius * 0.62,
      Math.min(radius * 1.15, radial - valleyPinch - secondaryPinch + ridgeBoost),
    );
    const out = dir.multiplyScalar(rFinal);

    // Keep all 3 axes balanced around ~1.0 unit diameter while remaining naturally asymmetric
    out.x *= 1.03;
    out.y *= 0.96;
    out.z *= 1.01;

    const res = {
      pos: out,
      valleyDepth: valleyPinch + secondaryPinch,
      dominant,
    };
    displacedCache.set(key, res);
    return res;
  };

  const colorPalette = LAVENDER_HEX_PALETTE.map((h) => new THREE.Color(h));

  const corePositions: number[] = [];
  const coreMorph: number[] = [];
  const coreUVs: number[] = [];
  const coreColors: number[] = [];

  const deepPositions: number[] = [];
  const deepMorph: number[] = [];

  const tmpCentroid = new THREE.Vector3();
  const tmpE1 = new THREE.Vector3();
  const tmpE2 = new THREE.Vector3();
  const tmpNorm = new THREE.Vector3();

  for (let i = 0; i < basePos.count; i += 3) {
    const rA = evalCrumpledPoint(basePos.getX(i), basePos.getY(i), basePos.getZ(i));
    const rB = evalCrumpledPoint(
      basePos.getX(i + 1),
      basePos.getY(i + 1),
      basePos.getZ(i + 1),
    );
    const rC = evalCrumpledPoint(
      basePos.getX(i + 2),
      basePos.getY(i + 2),
      basePos.getZ(i + 2),
    );

    const a = rA.pos;
    const b = rB.pos;
    const c = rC.pos;

    tmpCentroid.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    tmpE1.subVectors(b, a);
    tmpE2.subVectors(c, a);
    tmpNorm.crossVectors(tmpE1, tmpE2).normalize();

    const avgValley = (rA.valleyDepth + rB.valleyDepth + rC.valleyDepth) / 3;
    const expandDist = 1.65 + (rA.dominant % 6) * 0.24;

    const pushOut = (p: THREE.Vector3) => [
      p.x + tmpNorm.x * expandDist + tmpCentroid.x * 1.1,
      p.y + tmpNorm.y * expandDist + tmpCentroid.y * 1.1,
      p.z + tmpNorm.z * expandDist + tmpCentroid.z * 1.1,
    ];

    if (avgValley > 0.085) {
      // Deep shadowed inner valley crease triangles
      deepPositions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
      const ma = pushOut(a);
      const mb = pushOut(b);
      const mc = pushOut(c);
      deepMorph.push(...ma, ...mb, ...mc);
    }

    corePositions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    const ma = pushOut(a);
    const mb = pushOut(b);
    const mc = pushOut(c);
    coreMorph.push(...ma, ...mb, ...mc);

    // Subtle rich lavender per-facet shading variation (higher ridges lighter, creases deeper wisteria/plum)
    const toneIdx =
      avgValley > 0.08
        ? 4 + (rA.dominant % 2)
        : avgValley > 0.045
          ? 2 + (rA.dominant % 2)
          : rA.dominant % 3;
    const col = colorPalette[Math.min(colorPalette.length - 1, toneIdx)];
    coreColors.push(col.r, col.g, col.b, col.r, col.g, col.b, col.r, col.g, col.b);

    // Assign UVs to one of the 16 Printed Portfolio Atlas tiles
    const tile = rA.dominant % 16;
    const tc = tile % 4;
    const tr = Math.floor(tile / 4);
    const uBase = tc * 0.25 + 0.025;
    const vBase = 1 - (tr + 1) * 0.25 + 0.025;
    const span = 0.2;

    coreUVs.push(
      uBase + (((a.x + 1) * 0.5) % 1) * span,
      vBase + (((a.y + 1) * 0.5) % 1) * span,
      uBase + (((b.x + 1) * 0.5) % 1) * span,
      vBase + (((b.y + 1) * 0.5) % 1) * span,
      uBase + (((c.x + 1) * 0.5) % 1) * span,
      vBase + (((c.y + 1) * 0.5) % 1) * span,
    );
  }

  baseSphere.dispose();

  const coreGeo = new THREE.BufferGeometry();
  coreGeo.setAttribute('position', new THREE.Float32BufferAttribute(corePositions, 3));
  coreGeo.setAttribute('uv', new THREE.Float32BufferAttribute(coreUVs, 2));
  coreGeo.setAttribute('color', new THREE.Float32BufferAttribute(coreColors, 3));
  coreGeo.morphAttributes.position = [
    new THREE.Float32BufferAttribute(coreMorph, 3),
  ];
  coreGeo.computeVertexNormals();
  coreGeo.computeBoundingBox();
  coreGeo.computeBoundingSphere();

  const deepValleyGeo = new THREE.BufferGeometry();
  deepValleyGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(deepPositions, 3),
  );
  deepValleyGeo.morphAttributes.position = [
    new THREE.Float32BufferAttribute(deepMorph, 3),
  ];
  deepValleyGeo.computeVertexNormals();

  // 2. Outer Layered Folded Paper Pleats / Overlapping Tucked Flaps (20 multi-facet flaps)
  const layerPositions: number[] = [];
  const layerMorph: number[] = [];
  const layerUVs: number[] = [];
  const layerColors: number[] = [];

  const flapCount = 20;
  for (let f = 0; f < flapCount; f++) {
    const p = planes[(f * 2 + 1) % planes.length];
    const dir = new THREE.Vector3(p.nx, p.ny, p.nz).normalize();
    const refUp = Math.abs(dir.y) > 0.85 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const tangent = new THREE.Vector3().crossVectors(dir, refUp).normalize();
    const bitangent = new THREE.Vector3().crossVectors(dir, tangent).normalize();

    const baseR = radius * (0.86 + (f % 3) * 0.04);
    const midR = radius * (1.03 + (f % 4) * 0.025);
    const tipR = radius * (1.08 + (f % 3) * 0.035);
    const w = 0.14 + (f % 4) * 0.028;

    // Creased 3-triangle folded paper pleat with tucked ridge & curled edge
    const v0 = dir.clone().multiplyScalar(baseR).addScaledVector(tangent, -w);
    const v1 = dir.clone().multiplyScalar(baseR).addScaledVector(tangent, w);
    const vMid = dir
      .clone()
      .multiplyScalar(midR)
      .addScaledVector(bitangent, w * 0.48);
    const vTipA = dir
      .clone()
      .multiplyScalar(tipR)
      .addScaledVector(tangent, w * 0.62)
      .addScaledVector(bitangent, -w * 0.35);
    const vTipB = dir
      .clone()
      .multiplyScalar(tipR * 0.96)
      .addScaledVector(tangent, -w * 0.55)
      .addScaledVector(bitangent, w * 0.72);

    const tile = (f * 5 + 2) % 16;
    const tc = tile % 4;
    const tr = Math.floor(tile / 4);
    const u0 = tc * 0.25 + 0.025;
    const u1 = u0 + 0.2;
    const uv0 = 1 - (tr + 1) * 0.25 + 0.025;
    const uv1 = uv0 + 0.2;
    const col = colorPalette[f % 4]; // #E9E1F5 .. #A98ACB

    const addLayerTri = (
      pa: THREE.Vector3,
      pb: THREE.Vector3,
      pc: THREE.Vector3,
      uva: [number, number],
      uvb: [number, number],
      uvc: [number, number],
    ) => {
      layerPositions.push(pa.x, pa.y, pa.z, pb.x, pb.y, pb.z, pc.x, pc.y, pc.z);
      const ex = 2.85;
      layerMorph.push(
        pa.x * ex + dir.x * 0.85,
        pa.y * ex + dir.y * 0.85,
        pa.z * ex + dir.z * 0.85,
        pb.x * ex + dir.x * 0.85,
        pb.y * ex + dir.y * 0.85,
        pb.z * ex + dir.z * 0.85,
        pc.x * ex + dir.x * 0.85,
        pc.y * ex + dir.y * 0.85,
        pc.z * ex + dir.z * 0.85,
      );
      layerUVs.push(uva[0], uva[1], uvb[0], uvb[1], uvc[0], uvc[1]);
      layerColors.push(col.r, col.g, col.b, col.r, col.g, col.b, col.r, col.g, col.b);
    };

    addLayerTri(v0, v1, vMid, [u0, uv0], [u1, uv0], [(u0 + u1) * 0.5, uv1]);
    addLayerTri(v1, vTipA, vMid, [u1, uv0], [u1, uv1], [(u0 + u1) * 0.5, uv1]);
    addLayerTri(v0, vMid, vTipB, [u0, uv0], [(u0 + u1) * 0.5, uv1], [u0, uv1]);
  }

  const layerGeo = new THREE.BufferGeometry();
  layerGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(layerPositions, 3),
  );
  layerGeo.setAttribute('uv', new THREE.Float32BufferAttribute(layerUVs, 2));
  layerGeo.setAttribute('color', new THREE.Float32BufferAttribute(layerColors, 3));
  layerGeo.morphAttributes.position = [
    new THREE.Float32BufferAttribute(layerMorph, 3),
  ];
  layerGeo.computeVertexNormals();
  layerGeo.computeBoundingBox();

  const creaseEdgeGeo = new THREE.EdgesGeometry(layerGeo, 22);

  return {
    coreGeo,
    layerGeo,
    deepValleyGeo,
    creaseEdgeGeo,
  };
}
