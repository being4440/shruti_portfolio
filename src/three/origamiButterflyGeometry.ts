import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type {PaperMaterialSet} from './origamiPaperMaterial';

export interface OrigamiButterflyRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  leftForewing: THREE.Group;
  rightForewing: THREE.Group;
  leftTip: THREE.Group;
  rightTip: THREE.Group;
  leftTipAxis: THREE.Vector3;
  rightTipAxis: THREE.Vector3;
  leftHindwing: THREE.Group;
  rightHindwing: THREE.Group;
  leftAntenna: THREE.Group;
  rightAntenna: THREE.Group;
  disposables: THREE.BufferGeometry[];
}

type MaterialSlot =
  | 'primaryWing'
  | 'lightFacet'
  | 'deepCrease'
  | 'blushFacet'
  | 'ivoryHighlight'
  | 'bodyDark'
  | 'bodySpine';

interface FacetSpec {
  a: THREE.Vector3;
  b: THREE.Vector3;
  c: THREE.Vector3;
  slot: MaterialSlot;
  thickness?: number;
}

const _ab = new THREE.Vector3();
const _ac = new THREE.Vector3();
const _normal = new THREE.Vector3();

/**
 * Builds a watertight 3D triangular paper prism (top face, bottom face, and
 * 3 visible cut-paper thickness edge quads) with planar UVs and crisp normals.
 */
function createPaperTriangleSlab(
  a: THREE.Vector3,
  b: THREE.Vector3,
  c: THREE.Vector3,
  thickness = 0.022,
): THREE.BufferGeometry {
  _ab.subVectors(b, a);
  _ac.subVectors(c, a);
  _normal.crossVectors(_ab, _ac);
  const len = _normal.length();
  if (len < 1e-6) {
    _normal.set(0, 0, 1);
  } else {
    _normal.divideScalar(len);
  }

  const half = thickness * 0.5;
  const off = _normal.clone().multiplyScalar(half);

  const ta = a.clone().add(off);
  const tb = b.clone().add(off);
  const tc = c.clone().add(off);

  const ba = a.clone().sub(off);
  const bb = b.clone().sub(off);
  const bc = c.clone().sub(off);

  const positions: number[] = [];
  const uvs: number[] = [];

  const pushTri = (p1: THREE.Vector3, p2: THREE.Vector3, p3: THREE.Vector3) => {
    positions.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z, p3.x, p3.y, p3.z);
    // Planar world-aligned UVs keep cardstock grain scale uniform across facets
    uvs.push(
      p1.x * 0.45 + 0.5,
      p1.y * 0.45 + 0.5,
      p2.x * 0.45 + 0.5,
      p2.y * 0.45 + 0.5,
      p3.x * 0.45 + 0.5,
      p3.y * 0.45 + 0.5,
    );
  };

  // Top surface (+normal)
  pushTri(ta, tb, tc);
  // Bottom surface (-normal, reversed winding)
  pushTri(ba, bc, bb);

  // 3 perimeter edge quads showing physical cardstock thickness
  const addEdgeQuad = (
    t1: THREE.Vector3,
    t2: THREE.Vector3,
    b1: THREE.Vector3,
    b2: THREE.Vector3,
  ) => {
    pushTri(t1, b1, b2);
    pushTri(t1, b2, t2);
  };

  addEdgeQuad(ta, tb, ba, bb);
  addEdgeQuad(tb, tc, bb, bc);
  addEdgeQuad(tc, ta, bc, ba);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Merges facets sharing the same material slot into single draw-call meshes
 * and attaches crisp crease EdgeSegments.
 */
function buildFoldedPanel(
  facets: FacetSpec[],
  materials: PaperMaterialSet,
  disposables: THREE.BufferGeometry[],
  withHighlightEdges = true,
): THREE.Group {
  const group = new THREE.Group();
  const buckets = new Map<MaterialSlot, THREE.BufferGeometry[]>();

  for (const f of facets) {
    const slab = createPaperTriangleSlab(f.a, f.b, f.c, f.thickness ?? 0.022);
    const list = buckets.get(f.slot);
    if (list) list.push(slab);
    else buckets.set(f.slot, [slab]);
  }

  for (const [slot, geos] of buckets.entries()) {
    const merged = BufferGeometryUtils.mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) continue;
    disposables.push(merged);

    const mesh = new THREE.Mesh(merged, materials[slot]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    // Subtle crisp paper crease lines along sharp fold angles
    const edgesGeo = new THREE.EdgesGeometry(merged, 22);
    disposables.push(edgesGeo);
    const edges = new THREE.LineSegments(
      edgesGeo,
      withHighlightEdges && slot === 'lightFacet'
        ? materials.highlightLine
        : materials.creaseLine,
    );
    group.add(edges);
  }

  return group;
}

function mirrorSpecX(specs: FacetSpec[]): FacetSpec[] {
  return specs.map((s) => ({
    a: new THREE.Vector3(-s.a.x, s.a.y, s.a.z),
    // Reverse b & c to maintain outward winding after mirroring X
    b: new THREE.Vector3(-s.c.x, s.c.y, s.c.z),
    c: new THREE.Vector3(-s.b.x, s.b.y, s.b.z),
    slot: s.slot,
    thickness: s.thickness,
  }));
}

function createFoldedPaperAntenna(
  side: -1 | 1,
  materials: PaperMaterialSet,
  disposables: THREE.BufferGeometry[],
): THREE.Group {
  const curve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(side * 0.08, 0.24, 0.06),
    new THREE.Vector3(side * 0.24, 0.46, 0.14),
    new THREE.Vector3(side * 0.42, 0.62, 0.18),
  );

  const segments = 9;
  const facets: FacetSpec[] = [];
  for (let i = 0; i < segments; i++) {
    const t0 = i / segments;
    const t1 = (i + 1) / segments;
    const p0 = curve.getPoint(t0);
    const p1 = curve.getPoint(t1);
    const w0 = THREE.MathUtils.lerp(0.022, 0.008, t0);
    const w1 = THREE.MathUtils.lerp(0.022, 0.008, t1);

    // V-creased folded paper ribbon strip
    const l0 = new THREE.Vector3(p0.x - side * w0, p0.y, p0.z - 0.006);
    const r0 = new THREE.Vector3(p0.x + side * w0, p0.y, p0.z + 0.006);
    const l1 = new THREE.Vector3(p1.x - side * w1, p1.y, p1.z - 0.006);
    const r1 = new THREE.Vector3(p1.x + side * w1, p1.y, p1.z + 0.006);

    facets.push(
      {a: l0, b: r0, c: r1, slot: 'bodyDark', thickness: 0.011},
      {a: l0, b: r1, c: l1, slot: 'bodySpine', thickness: 0.011},
    );
  }

  // Tiny diamond folded tip at antenna end
  const end = curve.getPoint(1);
  const tipTop = new THREE.Vector3(
    end.x + side * 0.045,
    end.y + 0.055,
    end.z + 0.015,
  );
  const tipA = new THREE.Vector3(end.x - side * 0.02, end.y + 0.01, end.z);
  const tipB = new THREE.Vector3(end.x + side * 0.024, end.y - 0.01, end.z + 0.012);
  facets.push({a: tipA, b: tipB, c: tipTop, slot: 'bodyDark', thickness: 0.012});

  return buildFoldedPanel(facets, materials, disposables, false);
}

export function buildOrigamiButterflyRig(
  materials: PaperMaterialSet,
): OrigamiButterflyRig {
  const disposables: THREE.BufferGeometry[] = [];
  const root = new THREE.Group();

  // =========================================================================
  // 1. CENTRAL FOLDED BODY (PLEATED THORAX, ABDOMEN & DORSAL DIAMOND)
  // =========================================================================
  const head = new THREE.Vector3(0, 0.56, 0.05);
  const collar = new THREE.Vector3(0, 0.36, 0.16);
  const thoraxPeak = new THREE.Vector3(0, 0.14, 0.18);
  const waist = new THREE.Vector3(0, -0.08, 0.12);
  const abdRidge = new THREE.Vector3(0, -0.44, 0.09);
  const tailTip = new THREE.Vector3(0, -0.84, -0.02);

  const lThorax = new THREE.Vector3(-0.11, 0.22, 0.01);
  const lWaist = new THREE.Vector3(-0.075, -0.07, -0.01);
  const lAbd = new THREE.Vector3(-0.085, -0.45, -0.02);

  const leftBodyFacets: FacetSpec[] = [
    {a: head, b: lThorax, c: collar, slot: 'bodySpine', thickness: 0.022},
    {a: collar, b: lThorax, c: thoraxPeak, slot: 'bodyDark', thickness: 0.024},
    {a: thoraxPeak, b: lThorax, c: lWaist, slot: 'bodyDark', thickness: 0.024},
    {a: thoraxPeak, b: lWaist, c: waist, slot: 'bodySpine', thickness: 0.022},
    {a: waist, b: lWaist, c: lAbd, slot: 'bodyDark', thickness: 0.022},
    {a: waist, b: lAbd, c: abdRidge, slot: 'bodyDark', thickness: 0.022},
    {a: abdRidge, b: lAbd, c: tailTip, slot: 'bodySpine', thickness: 0.02},
  ];
  const bodyFacets = [...leftBodyFacets, ...mirrorSpecX(leftBodyFacets)];
  const bodyGroup = buildFoldedPanel(bodyFacets, materials, disposables, false);
  root.add(bodyGroup);

  // =========================================================================
  // 2. FOLDED PAPER ANTENNAE
  // =========================================================================
  const leftAntenna = createFoldedPaperAntenna(-1, materials, disposables);
  leftAntenna.position.set(-0.024, 0.5, 0.06);
  const rightAntenna = createFoldedPaperAntenna(1, materials, disposables);
  rightAntenna.position.set(0.024, 0.5, 0.06);
  bodyGroup.add(leftAntenna, rightAntenna);

  // =========================================================================
  // 3. LEFT & RIGHT UPPER FOREWINGS + HINGED OUTER TIPS
  // =========================================================================
  const forewingPivotOffset = new THREE.Vector3(-0.055, 0.1, 0.025);

  // Key vertices in leftForewing local space (x <= 0)
  const rTop = new THREE.Vector3(0, 0.34, 0.03);
  const rMid = new THREE.Vector3(0, 0.02, 0.05);
  const rBot = new THREE.Vector3(0, -0.22, -0.02);

  const m1 = new THREE.Vector3(-0.54, 0.44, 0.18); // primary mountain ridge
  const m2 = new THREE.Vector3(-1.02, 0.92, 0.1); // outer tip crease top
  const v1 = new THREE.Vector3(-0.66, 0.02, -0.1); // deep valley pocket
  const v2 = new THREE.Vector3(-1.18, 0.24, -0.05); // outer tip crease bottom
  const t1 = new THREE.Vector3(-0.84, -0.32, 0.06); // trailing fold ridge

  const leftForewingFacets: FacetSpec[] = [
    {a: rTop, b: m2, c: m1, slot: 'lightFacet', thickness: 0.022},
    {a: rTop, b: m1, c: rMid, slot: 'ivoryHighlight', thickness: 0.022},
    {a: rMid, b: m1, c: v1, slot: 'primaryWing', thickness: 0.022},
    {a: m1, b: m2, c: v2, slot: 'primaryWing', thickness: 0.022},
    {a: m1, b: v2, c: v1, slot: 'deepCrease', thickness: 0.022},
    {a: rMid, b: v1, c: t1, slot: 'blushFacet', thickness: 0.022},
    {a: rMid, b: t1, c: rBot, slot: 'deepCrease', thickness: 0.022},
    {a: v1, b: v2, c: t1, slot: 'lightFacet', thickness: 0.022},
  ];

  // Outer wingtip hinged strictly along the M2 -> V2 fold line
  const tipPeak = new THREE.Vector3(-1.84, 1.06, 0.22);
  const tipMid = new THREE.Vector3(-1.66, 0.56, 0.02);
  const tipLow = new THREE.Vector3(-1.4, 0.14, 0.1);

  const leftTipOffset = m2.clone();
  const toTipLocal = (v: THREE.Vector3) => v.clone().sub(leftTipOffset);
  const leftTipFacets: FacetSpec[] = [
    {
      a: toTipLocal(m2),
      b: toTipLocal(tipPeak),
      c: toTipLocal(tipMid),
      slot: 'lightFacet',
      thickness: 0.02,
    },
    {
      a: toTipLocal(m2),
      b: toTipLocal(tipMid),
      c: toTipLocal(v2),
      slot: 'blushFacet',
      thickness: 0.02,
    },
    {
      a: toTipLocal(v2),
      b: toTipLocal(tipMid),
      c: toTipLocal(tipLow),
      slot: 'primaryWing',
      thickness: 0.02,
    },
  ];

  const leftTipAxis = new THREE.Vector3().subVectors(v2, m2).normalize();
  const rightTipAxis = new THREE.Vector3(
    -leftTipAxis.x,
    leftTipAxis.y,
    leftTipAxis.z,
  ).normalize();

  const leftForewing = buildFoldedPanel(
    leftForewingFacets,
    materials,
    disposables,
  );
  leftForewing.position.copy(forewingPivotOffset);
  const leftTip = buildFoldedPanel(leftTipFacets, materials, disposables);
  leftTip.position.copy(leftTipOffset);
  leftForewing.add(leftTip);
  root.add(leftForewing);

  const rightForewing = buildFoldedPanel(
    mirrorSpecX(leftForewingFacets),
    materials,
    disposables,
  );
  rightForewing.position.set(
    -forewingPivotOffset.x,
    forewingPivotOffset.y,
    forewingPivotOffset.z,
  );
  const rightTip = buildFoldedPanel(
    mirrorSpecX(leftTipFacets),
    materials,
    disposables,
  );
  rightTip.position.set(-leftTipOffset.x, leftTipOffset.y, leftTipOffset.z);
  rightForewing.add(rightTip);
  root.add(rightForewing);

  // =========================================================================
  // 4. LEFT & RIGHT LOWER HINDWINGS (RADIAL PLEATED FAN)
  // =========================================================================
  const hindwingPivotOffset = new THREE.Vector3(-0.045, -0.18, -0.045);

  const hTop = new THREE.Vector3(0, 0.08, 0.02);
  const hBot = new THREE.Vector3(0, -0.46, -0.02);
  const hOuterTop = new THREE.Vector3(-1.12, -0.04, 0.06);
  const hValley = new THREE.Vector3(-0.68, -0.46, -0.11);
  const hTailPeak = new THREE.Vector3(-1.24, -0.78, 0.14);
  const hTailBot = new THREE.Vector3(-0.64, -1.06, 0.02);
  const hInnerBot = new THREE.Vector3(-0.18, -0.78, 0.07);

  const leftHindwingFacets: FacetSpec[] = [
    {a: hTop, b: hOuterTop, c: hValley, slot: 'deepCrease', thickness: 0.021},
    {a: hTop, b: hValley, c: hBot, slot: 'primaryWing', thickness: 0.021},
    {a: hOuterTop, b: hTailPeak, c: hValley, slot: 'blushFacet', thickness: 0.021},
    {a: hValley, b: hTailPeak, c: hTailBot, slot: 'lightFacet', thickness: 0.021},
    {a: hBot, b: hValley, c: hTailBot, slot: 'primaryWing', thickness: 0.021},
    {a: hBot, b: hTailBot, c: hInnerBot, slot: 'deepCrease', thickness: 0.021},
  ];

  const leftHindwing = buildFoldedPanel(
    leftHindwingFacets,
    materials,
    disposables,
  );
  leftHindwing.position.copy(hindwingPivotOffset);
  root.add(leftHindwing);

  const rightHindwing = buildFoldedPanel(
    mirrorSpecX(leftHindwingFacets),
    materials,
    disposables,
  );
  rightHindwing.position.set(
    -hindwingPivotOffset.x,
    hindwingPivotOffset.y,
    hindwingPivotOffset.z,
  );
  root.add(rightHindwing);

  return {
    root,
    bodyGroup,
    leftForewing,
    rightForewing,
    leftTip,
    rightTip,
    leftTipAxis,
    rightTipAxis,
    leftHindwing,
    rightHindwing,
    leftAntenna,
    rightAntenna,
    disposables,
  };
}
