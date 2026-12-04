import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {RotateCcw} from 'lucide-react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {PortfolioTheme, useTheme} from '../context/ThemeContext';
import {useViewportAndMotion} from '../hooks/useViewportAndMotion';
import {buildOrigamiButterflyRig, OrigamiButterflyRig} from '../three/origamiButterflyGeometry';
import {
  applyThemeToPaperMaterials,
  createPaperMaterialSet,
  disposePaperMaterialSet,
  PaperMaterialSet,
} from '../three/origamiPaperMaterial';
import {useChaosTrigger} from './ChaosModeController';
import {ChaosPhase} from '../data/chaosThemes';
import {useButterflyEffect} from './ButterflyEffectController';
import {
  BUTTERFLY_EFFECT_THEMES,
  ButterflyEffectState,
} from '../data/butterflyEffectThemes';

export interface OrigamiButterflyProps {
  onSettled?: () => void;
  staticOpen?: boolean;
}

type UnfoldStage =
  | 'packet'
  | 'body'
  | 'upper-left'
  | 'upper-right'
  | 'lower-left'
  | 'lower-right'
  | 'complete';

const UNFOLD_SEQUENCE: {stage: UnfoldStage; delayAfterPrevMs: number}[] = [
  {stage: 'body', delayAfterPrevMs: 550},
  {stage: 'upper-left', delayAfterPrevMs: 570},
  {stage: 'upper-right', delayAfterPrevMs: 430},
  {stage: 'lower-left', delayAfterPrevMs: 550},
  {stage: 'lower-right', delayAfterPrevMs: 400},
  {stage: 'complete', delayAfterPrevMs: 650},
];

const STAGE_INDEX: Record<UnfoldStage, number> = {
  packet: 0,
  body: 1,
  'upper-left': 2,
  'upper-right': 3,
  'lower-left': 4,
  'lower-right': 5,
  complete: 6,
};

interface TrailParticle {
  active: boolean;
  age: number;
  maxAge: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  scale: number;
}

// Module-scoped reusable helpers to guarantee zero GC allocations per frame
const _targetQuat = new THREE.Quaternion();
const _flightQuat = new THREE.Quaternion();
const _bankQuat = new THREE.Quaternion();
const _pitchQuat = new THREE.Quaternion();
const _basisMat = new THREE.Matrix4();
const _xAxis = new THREE.Vector3();
const _yAxis = new THREE.Vector3();
const _zAxis = new THREE.Vector3();
const _dorsalHint = new THREE.Vector3(0, 0.25, 1);
const _localX = new THREE.Vector3(1, 0, 0);
const _localY = new THREE.Vector3(0, 1, 0);
const _splinePos = new THREE.Vector3();
const _splineTangent = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _colorScratch = new THREE.Color();

const _hemiSky: Record<PortfolioTheme, number> = {
  lavender: 0xf1ecff,
  'midnight-ocean': 0xd8e4ff,
  'minty-pop': 0xf0fff8,
};
const _hemiGround: Record<PortfolioTheme, number> = {
  lavender: 0x8d79aa,
  'midnight-ocean': 0x1e3588,
  'minty-pop': 0x6c9a8b,
};

function getCappedDpr(isSoftwareGl: boolean): number {
  if (isSoftwareGl || typeof window === 'undefined') return 1;
  const maxCap = window.innerWidth < 768 ? 1.5 : 2;
  return Math.min(window.devicePixelRatio || 1, maxCap);
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createTrailShardGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const vertices = new Float32Array([
    0, 0.11, 0.01,
    -0.085, -0.06, -0.01,
    0.09, -0.04, 0.015,
    0, 0.11, 0.01,
    0.09, -0.04, 0.015,
    0, -0.1, -0.01,
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Heavy 3D Origami Butterfly Three.js Scene (loaded lazily after first paint).
 * Includes mobile DPR cap, visibilitychange rAF pausing, and staggered GPU setup.
 */
export function OrigamiButterflyScene({
  onSettled,
  staticOpen = false,
}: OrigamiButterflyProps) {
  const {theme} = useTheme();
  const {chaosPhase} = useChaosTrigger();
  const {
    effectState,
    registerButterflyClick,
    butterflyPulseTick,
    notifyEffectState,
    setShowEndingMessage,
  } = useButterflyEffect();

  const containerRef = useRef<HTMLDivElement>(null);
  const stageBoxRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);

  const {isVisible, prefersReducedMotion} = useViewportAndMotion(containerRef, {
    threshold: 0.15,
    rootMargin: '40px 0px',
  });

  const isStaticMode = staticOpen || prefersReducedMotion;

  const [stage, setStage] = useState<UnfoldStage>(() =>
    isStaticMode ? 'complete' : 'packet',
  );
  const [runId, setRunId] = useState(0);
  const [sequenceIndex, setSequenceIndex] = useState<number>(() =>
    isStaticMode ? UNFOLD_SEQUENCE.length : 0,
  );
  const [webglFailed, setWebglFailed] = useState(false);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);

  // Live mutable refs so React state & theme changes never rebuild WebGL context
  const stageRef = useRef<UnfoldStage>(stage);
  stageRef.current = stage;
  const isVisibleRef = useRef(isVisible);
  isVisibleRef.current = isVisible;
  const isStaticRef = useRef(isStaticMode);
  isStaticRef.current = isStaticMode;
  const themeRef = useRef<PortfolioTheme>(theme);
  themeRef.current = theme;
  const chaosPhaseRef = useRef<ChaosPhase>(chaosPhase);
  chaosPhaseRef.current = chaosPhase;
  const effectStateRef = useRef<ButterflyEffectState>(effectState);
  effectStateRef.current = effectState;

  const notifyEffectStateRef = useRef(notifyEffectState);
  notifyEffectStateRef.current = notifyEffectState;
  const setShowEndingMessageRef = useRef(setShowEndingMessage);
  setShowEndingMessageRef.current = setShowEndingMessage;

  const pointerTiltRef = useRef({x: 0, y: 0});
  const onSettledRef = useRef(onSettled);
  onSettledRef.current = onSettled;

  // Trigger render & flight-mode callbacks inside WebGL effect
  const sceneSyncRef = useRef<(() => void) | null>(null);
  const flightSyncRef = useRef<((state: ButterflyEffectState) => void) | null>(
    null,
  );
  const clickShiverRef = useRef(0);

  // Add subtle tactile wing shiver on incomplete butterfly clicks (1..4)
  useEffect(() => {
    if (butterflyPulseTick > 0) {
      clickShiverRef.current = 1;
    }
  }, [butterflyPulseTick]);

  // Reset unfolding sequence on manual replay or reduced-motion transition
  useEffect(() => {
    if (isStaticMode) {
      setStage('complete');
      setSequenceIndex(UNFOLD_SEQUENCE.length);
      onSettledRef.current?.();
      return;
    }

    setStage('packet');
    setSequenceIndex(0);
  }, [runId, isStaticMode]);

  // Step-by-step unfolding advances only while visible in viewport
  useEffect(() => {
    if (isStaticMode || !isVisible) return;
    if (sequenceIndex >= UNFOLD_SEQUENCE.length) return;

    const currentStep = UNFOLD_SEQUENCE[sequenceIndex];
    const timer = window.setTimeout(() => {
      setStage(currentStep.stage);
      setSequenceIndex(sequenceIndex + 1);
      if (currentStep.stage === 'complete') {
        onSettledRef.current?.();
      }
    }, currentStep.delayAfterPrevMs);

    return () => window.clearTimeout(timer);
  }, [isStaticMode, isVisible, sequenceIndex]);

  // Update Three.js materials immediately when portfolio theme toggles
  useEffect(() => {
    sceneSyncRef.current?.();
  }, [theme, stage, isStaticMode, isVisible, effectState]);

  // Synchronously promote/restore the WebGL canvas between hero stage and fullscreen viewport flight
  useLayoutEffect(() => {
    if (isStaticMode) return;
    flightSyncRef.current?.(effectState);
  }, [effectState, isStaticMode]);

  // Initialize Three.js Scene once inside isolated canvasMountRef
  useEffect(() => {
    const mount = canvasMountRef.current;
    const stageBox = stageBoxRef.current;
    if (!mount || !stageBox) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(getCappedDpr(isSoftwareGl));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const initialW = Math.max(mount.clientWidth, 280);
    const initialH = Math.max(mount.clientHeight, 240);
    const camera = new THREE.PerspectiveCamera(
      34,
      initialW / initialH,
      0.1,
      80,
    );
    camera.position.set(0, 0.08, 6.25);
    camera.lookAt(0, 0.02, 0);
    renderer.setSize(initialW, initialH, false);

    // 3-Point Studio Lighting + Hemisphere Fill
    const hemiLight = new THREE.HemisphereLight(
      _hemiSky[themeRef.current],
      _hemiGround[themeRef.current],
      0.95,
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ed, 2.05);
    keyLight.position.set(3.2, 4.4, 4.6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -3.2;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe6dcff, 0.78);
    fillLight.position.set(-3.6, 1.8, 3.6);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.65);
    rimLight.position.set(0.4, 3.0, -4.0);
    scene.add(rimLight);

    // Transparent cast shadow backdrop catching real-time wing shadows in resting mode
    const shadowPlaneGeo = new THREE.PlaneGeometry(10, 10);
    const shadowPlaneMat = new THREE.ShadowMaterial({opacity: 0.12});
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.position.set(0, -0.1, -1.2);
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    let isDisposed = false;
    let isPageHidden =
      typeof document !== 'undefined' && document.hidden;
    let frameId = 0;
    let setupRafId = 0;
    let resizeRafId = 0;
    let lastTime = performance.now();

    let envTarget: THREE.WebGLRenderTarget | null = null;
    let materials: PaperMaterialSet | null = null;
    let rig: OrigamiButterflyRig | null = null;
    let trailGeo: THREE.BufferGeometry | null = null;
    let trailMat: THREE.MeshStandardMaterial | null = null;
    let trailMesh: THREE.InstancedMesh | null = null;
    let trailPool: TrailParticle[] = [];
    const trailMax = isSoftwareGl ? 22 : window.innerWidth < 768 ? 26 : 42;

    const finalizeSetupAndStart = () => {
      if (isDisposed || !rig || !materials || !trailMesh || !trailMat) return;

      const rigRef = rig;
      const materialsRef = materials;
      const trailMeshRef = trailMesh;
      const trailMatRef = trailMat;

      const syncTrailColors = (t: PortfolioTheme) => {
        const spec = BUTTERFLY_EFFECT_THEMES[t];
        trailMatRef.emissive.setHex(spec.emissiveHex);
        trailMatRef.emissiveIntensity = spec.emissiveIntensity;
        for (let i = 0; i < trailMax; i++) {
          _colorScratch.setHex(
            spec.particleColors[i % spec.particleColors.length],
          );
          trailMeshRef.setColorAt(i, _colorScratch);
        }
        if (trailMeshRef.instanceColor) {
          trailMeshRef.instanceColor.needsUpdate = true;
        }
      };
      syncTrailColors(themeRef.current);

      const hideAllTrailParticles = () => {
        _dummy.position.set(0, 0, -50);
        _dummy.scale.setScalar(0);
        _dummy.updateMatrix();
        for (let i = 0; i < trailMax; i++) {
          trailPool[i].active = false;
          trailMeshRef.setMatrixAt(i, _dummy.matrix);
        }
        trailMeshRef.instanceMatrix.needsUpdate = true;
        trailMeshRef.visible = false;
      };
      hideAllTrailParticles();

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Kinematic state initialized to match static/packet initial pose
      const startOpen = isStaticRef.current || stageRef.current === 'complete';
      const kin = {
        rootScale: startOpen ? 1 : 0.48,
        rootRotX: startOpen ? 0.28 : 0.52,
        rootRotY: startOpen ? -0.08 : 0.14,
        rootRotZ: startOpen ? 0.12 : 0.22,
        upperLeftAngle: startOpen ? 0.28 : 1.44,
        upperRightAngle: startOpen ? -0.28 : -1.44,
        lowerLeftAngle: startOpen ? 0.22 : 1.4,
        lowerRightAngle: startOpen ? -0.22 : -1.4,
        tipLeftAngle: startOpen ? -0.18 : -1.9,
        tipRightAngle: startOpen ? 0.18 : 1.9,
        antennaScale: startOpen ? 1 : 0.16,
        antennaTilt: startOpen ? -0.06 : 1.05,
        flutterBlend: startOpen && !isStaticRef.current ? 1 : 0,
        flutterPhase: 0,
        chaosFlightX: 0,
        chaosFlightY: 0,
        chaosFlightZ: 0,
        chaosFlightClock: 0,
        chaosIntensity: 0,
      };

      // Butterfly Effect Full-Viewport Spline Flight State
      const flight = {
        active: false,
        elapsed: 0,
        totalDuration: 13.8,
        takeoffDuration: 1.55,
        returnStartFrac: 0.78,
        halfW: 5,
        halfH: 3,
        dFlight: 12,
        startX: 0,
        startY: 0,
        curve: null as THREE.CatmullRomCurve3 | null,
        prevPos: new THREE.Vector3(),
        curPos: new THREE.Vector3(),
        prevDir: new THREE.Vector3(0, 1, 0),
        bankAngle: 0,
        trailSpawnClock: 0,
        cursorWorldX: 0,
        cursorWorldY: 0,
        cursorActive: false,
        curiosityOffsetX: 0,
        curiosityOffsetY: 0,
        curiosityCooldown: 0,
        interactingTimer: 0,
        footerMsgTriggered: false,
        reportedState: 'idle' as ButterflyEffectState,
      };

      const screenPointToFlightWorld = (clientX: number, clientY: number) => {
        const vw = Math.max(window.innerWidth, 1);
        const vh = Math.max(window.innerHeight, 1);
        const ndcX = (clientX / vw) * 2 - 1;
        const ndcY = -((clientY / vh) * 2 - 1);
        return {
          x: ndcX * flight.halfW,
          y: ndcY * flight.halfH,
        };
      };

      const getElementClampedWorld = (
        selector: string,
        fallbackNx: number,
        fallbackNy: number,
        preferSideOffset = 0,
      ): THREE.Vector3 => {
        const el = document.querySelector<HTMLElement>(selector);
        if (el) {
          const rect = el.getBoundingClientRect();
          const vh = Math.max(window.innerHeight, 1);
          if (rect.bottom > -vh * 0.15 && rect.top < vh * 1.15) {
            const cx = rect.left + rect.width * 0.5 + preferSideOffset;
            const cy = Math.min(
              vh * 0.82,
              Math.max(
                vh * 0.16,
                rect.top + Math.min(rect.height * 0.35, 110),
              ),
            );
            const pt = screenPointToFlightWorld(cx, cy);
            return new THREE.Vector3(
              THREE.MathUtils.clamp(
                pt.x,
                -flight.halfW * 0.78,
                flight.halfW * 0.78,
              ),
              THREE.MathUtils.clamp(
                pt.y,
                -flight.halfH * 0.76,
                flight.halfH * 0.76,
              ),
              0.35,
            );
          }
        }
        return new THREE.Vector3(
          fallbackNx * flight.halfW,
          fallbackNy * flight.halfH,
          0.35,
        );
      };

      const buildFlightSpline = () => {
        const hw = flight.halfW;
        const hh = flight.halfH;
        const sx = flight.startX;
        const sy = flight.startY;
        const isCompact = window.innerWidth < 768;
        const sideBias = isCompact ? 0.45 : 0.68;

        const p0 = new THREE.Vector3(sx, sy, 0);
        const p1 = new THREE.Vector3(
          THREE.MathUtils.clamp(sx - hw * 0.22, -hw * 0.76, hw * 0.76),
          THREE.MathUtils.clamp(sy + hh * 0.24, -hh * 0.72, hh * 0.74),
          1.1,
        );
        const pHero = getElementClampedWorld('#hero-heading', -0.42, 0.34, 40);
        pHero.z = 0.7;

        const pAbout = getElementClampedWorld('#about', -sideBias * 0.7, 0.12);
        pAbout.z = 0.9;

        const pProjects = getElementClampedWorld(
          '#projects article',
          sideBias * 0.85,
          -0.06,
          isCompact ? 0 : 120,
        );
        pProjects.x = THREE.MathUtils.clamp(
          pProjects.x + (isCompact ? 0.35 : 0.8),
          -hw * 0.78,
          hw * 0.78,
        );
        pProjects.z = 0.65;

        const pCreative = getElementClampedWorld(
          '#exploring',
          -sideBias * 0.65,
          -0.36,
        );
        pCreative.z = 1.05;

        const pFooter = getElementClampedWorld('footer', 0.12, -0.66);
        pFooter.y = THREE.MathUtils.clamp(pFooter.y, -hh * 0.74, -hh * 0.32);
        pFooter.z = 0.8;

        const pAscend = new THREE.Vector3(
          THREE.MathUtils.clamp(sx + hw * 0.28, -hw * 0.78, hw * 0.78),
          THREE.MathUtils.clamp(
            (pFooter.y + sy) * 0.5 + hh * 0.12,
            -hh * 0.6,
            hh * 0.72,
          ),
          0.95,
        );

        const pApproach = new THREE.Vector3(
          sx - 0.22,
          THREE.MathUtils.clamp(sy + 0.38, -hh * 0.8, hh * 0.95),
          0.45,
        );

        flight.curve = new THREE.CatmullRomCurve3(
          [
            p0,
            p1,
            pHero,
            pAbout,
            pProjects,
            pCreative,
            pFooter,
            pAscend,
            pApproach,
            p0.clone(),
          ],
          false,
          'catmullrom',
          0.55,
        );
      };

      const enterFullscreenFlight = () => {
        const rect = stageBox.getBoundingClientRect();
        const vw = Math.max(window.innerWidth, 320);
        const vh = Math.max(window.innerHeight, 320);
        const stageH = Math.max(rect.height, 140);

        const dFlight = 6.25 * (vh / stageH);
        const halfH = dFlight * Math.tan(THREE.MathUtils.degToRad(17));
        const halfW = halfH * (vw / vh);

        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const ndcX = (cx / vw) * 2 - 1;
        const ndcY = -((cy / vh) * 2 - 1);

        const startX = ndcX * halfW;
        const startY = ndcY * halfH + 0.02 * (stageH / vh);

        flight.active = true;
        flight.elapsed = 0;
        flight.totalDuration = vw < 768 ? 11.8 : 13.8;
        flight.dFlight = dFlight;
        flight.halfW = halfW;
        flight.halfH = halfH;
        flight.startX = THREE.MathUtils.clamp(
          startX,
          -halfW * 0.86,
          halfW * 0.86,
        );
        flight.startY = THREE.MathUtils.clamp(
          startY,
          -halfH * 0.86,
          halfH * 0.86,
        );
        flight.prevPos.set(flight.startX, flight.startY, 0);
        flight.curPos.set(flight.startX, flight.startY, 0);
        flight.prevDir.set(0, 1, 0);
        flight.bankAngle = 0;
        flight.trailSpawnClock = 0;
        flight.curiosityOffsetX = 0;
        flight.curiosityOffsetY = 0;
        flight.curiosityCooldown = 0;
        flight.interactingTimer = 0;
        flight.footerMsgTriggered = false;
        flight.reportedState = 'takeoff';

        buildFlightSpline();

        mount.style.position = 'fixed';
        mount.style.inset = '0px';
        mount.style.width = '100vw';
        mount.style.height = '100vh';
        mount.style.zIndex = '60';
        mount.style.pointerEvents = 'none';

        shadowPlane.visible = false;
        trailMeshRef.visible = true;
        syncTrailColors(themeRef.current);

        camera.aspect = vw / vh;
        camera.position.set(0, 0, dFlight);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(getCappedDpr(isSoftwareGl));
        renderer.setSize(vw, vh, false);

        rigRef.root.position.set(flight.startX, flight.startY, 0);
        renderer.render(scene, camera);
      };

      const exitFullscreenFlight = () => {
        flight.active = false;
        flight.curve = null;
        flight.cursorActive = false;
        hideAllTrailParticles();

        mount.style.position = '';
        mount.style.inset = '';
        mount.style.width = '';
        mount.style.height = '';
        mount.style.zIndex = '';
        mount.style.pointerEvents = '';

        const rect = stageBox.getBoundingClientRect();
        const w = Math.max(Math.round(rect.width), 200);
        const h = Math.max(Math.round(rect.height), 200);

        shadowPlane.visible = true;
        camera.aspect = w / h;
        camera.position.set(0, 0.08, 6.25);
        camera.lookAt(0, 0.02, 0);
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(getCappedDpr(isSoftwareGl));
        renderer.setSize(w, h, false);

        kin.rootRotX = 0.28;
        kin.rootRotY = -0.06;
        kin.rootRotZ = 0.12;
        rigRef.root.position.set(0, 0, 0);
        rigRef.root.rotation.set(kin.rootRotX, kin.rootRotY, kin.rootRotZ);
        renderer.render(scene, camera);
      };

      flightSyncRef.current = (state: ButterflyEffectState) => {
        if (state === 'takeoff' && !flight.active) {
          enterFullscreenFlight();
        } else if (
          (state === 'idle' || state === 'completed') &&
          flight.active
        ) {
          exitFullscreenFlight();
        }
      };

      const onWindowPointerMove = (e: PointerEvent) => {
        if (!flight.active) return;
        const pt = screenPointToFlightWorld(e.clientX, e.clientY);
        flight.cursorWorldX = pt.x;
        flight.cursorWorldY = pt.y;
        flight.cursorActive = true;
      };

      const onWindowTouchMove = (e: TouchEvent) => {
        if (!flight.active || e.touches.length === 0) return;
        const t = e.touches[0];
        const pt = screenPointToFlightWorld(t.clientX, t.clientY);
        flight.cursorWorldX = pt.x;
        flight.cursorWorldY = pt.y;
        flight.cursorActive = true;
      };

      window.addEventListener('pointermove', onWindowPointerMove, {
        passive: true,
      });
      window.addEventListener('touchstart', onWindowTouchMove, {passive: true});
      window.addEventListener('touchmove', onWindowTouchMove, {passive: true});

      const applyPoseToRig = (yOffset: number) => {
        rigRef.root.scale.setScalar(kin.rootScale);
        if (!flight.active) {
          rigRef.root.position.set(
            kin.chaosFlightX,
            yOffset + kin.chaosFlightY,
            kin.chaosFlightZ,
          );
          rigRef.root.rotation.set(kin.rootRotX, kin.rootRotY, kin.rootRotZ);
        }

        rigRef.leftForewing.rotation.y = kin.upperLeftAngle;
        rigRef.rightForewing.rotation.y = kin.upperRightAngle;
        rigRef.leftHindwing.rotation.y = kin.lowerLeftAngle;
        rigRef.rightHindwing.rotation.y = kin.lowerRightAngle;

        _targetQuat.setFromAxisAngle(rigRef.leftTipAxis, kin.tipLeftAngle);
        rigRef.leftTip.quaternion.copy(_targetQuat);
        _targetQuat.setFromAxisAngle(rigRef.rightTipAxis, kin.tipRightAngle);
        rigRef.rightTip.quaternion.copy(_targetQuat);

        rigRef.leftAntenna.scale.set(1, kin.antennaScale, 1);
        rigRef.rightAntenna.scale.set(1, kin.antennaScale, 1);
        rigRef.leftAntenna.rotation.x = kin.antennaTilt;
        rigRef.rightAntenna.rotation.x = kin.antennaTilt;
      };

      let lastAppliedTheme: PortfolioTheme = themeRef.current;
      const syncTheme = () => {
        if (lastAppliedTheme !== themeRef.current) {
          lastAppliedTheme = themeRef.current;
          applyThemeToPaperMaterials(materialsRef, lastAppliedTheme);
          hemiLight.color.setHex(_hemiSky[lastAppliedTheme]);
          hemiLight.groundColor.setHex(_hemiGround[lastAppliedTheme]);
          syncTrailColors(lastAppliedTheme);
        }
      };

      function afterDraw(cb: () => void) {
        if (isDisposed) return;
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!sync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        gl.flush();
        const poll = () => {
          if (isDisposed) return;
          const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      }

      const spawnTrailParticle = (x: number, y: number, z: number) => {
        for (let i = 0; i < trailMax; i++) {
          const p = trailPool[i];
          if (!p.active) {
            p.active = true;
            p.age = 0;
            p.maxAge = 0.85 + Math.random() * 0.55;
            p.x = x + (Math.random() - 0.5) * 0.22;
            p.y = y + (Math.random() - 0.5) * 0.22;
            p.z = z - 0.12 + (Math.random() - 0.5) * 0.15;
            p.vx = (Math.random() - 0.5) * 0.45;
            p.vy = -0.15 + (Math.random() - 0.5) * 0.4;
            p.vz = (Math.random() - 0.5) * 0.25;
            p.rx = Math.random() * Math.PI * 2;
            p.ry = Math.random() * Math.PI * 2;
            p.rz = Math.random() * Math.PI * 2;
            p.vrx = (Math.random() - 0.5) * 3.2;
            p.vry = (Math.random() - 0.5) * 3.2;
            p.vrz = (Math.random() - 0.5) * 3.2;
            p.scale = 0.72 + Math.random() * 0.65;
            return;
          }
        }
      };

      const stepTrailParticles = (dt: number) => {
        if (!trailMeshRef.visible) return;
        const spec = BUTTERFLY_EFFECT_THEMES[themeRef.current];
        for (let i = 0; i < trailMax; i++) {
          const p = trailPool[i];
          if (!p.active) {
            _dummy.position.set(0, 0, -50);
            _dummy.scale.setScalar(0);
            _dummy.updateMatrix();
            trailMeshRef.setMatrixAt(i, _dummy.matrix);
            continue;
          }

          p.age += dt;
          const t = p.age / p.maxAge;
          if (t >= 1) {
            p.active = false;
            _dummy.position.set(0, 0, -50);
            _dummy.scale.setScalar(0);
            _dummy.updateMatrix();
            trailMeshRef.setMatrixAt(i, _dummy.matrix);
            continue;
          }

          if (spec.motionCharacter === 'orbital') {
            const swirl = dt * 1.8;
            const ox = p.vx;
            p.vx = ox * Math.cos(swirl) - p.vy * Math.sin(swirl);
            p.vy = ox * Math.sin(swirl) + p.vy * Math.cos(swirl);
          } else if (spec.motionCharacter === 'playful') {
            p.vy += Math.sin(p.age * 8 + i) * 0.6 * dt;
          } else {
            p.vx += Math.cos(p.age * 3.2 + i) * 0.25 * dt;
            p.vy -= 0.08 * dt;
          }

          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.z += p.vz * dt;
          p.rx += p.vrx * dt;
          p.ry += p.vry * dt;
          p.rz += p.vrz * dt;

          const envelope =
            t < 0.2 ? t / 0.2 : 1 - smoothstep(0.2, 1.0, t);
          _dummy.position.set(p.x, p.y, p.z);
          _dummy.rotation.set(p.rx, p.ry, p.rz);
          _dummy.scale.setScalar(p.scale * envelope);
          _dummy.updateMatrix();
          trailMeshRef.setMatrixAt(i, _dummy.matrix);
        }
        trailMeshRef.instanceMatrix.needsUpdate = true;
      };

      const stepAndRender = (dt: number) => {
        syncTheme();

        const step = STAGE_INDEX[stageRef.current];
        const staticNow = isStaticRef.current;

        const bodyReady = step >= 1;
        const leftUpperOpen = step >= 2;
        const rightUpperOpen = step >= 3;
        const leftLowerOpen = step >= 4;
        const rightLowerOpen = step >= 5;
        const isComplete = step >= 6;

        const d = staticNow ? 1 : 1 - Math.exp(-5.4 * dt);

        if (clickShiverRef.current > 0) {
          clickShiverRef.current = Math.max(
            0,
            clickShiverRef.current - dt * 3.2,
          );
        }

        if (flight.active && flight.curve && !staticNow) {
          flight.elapsed += dt;
          const progress = THREE.MathUtils.clamp(
            flight.elapsed / flight.totalDuration,
            0,
            1,
          );

          const easeProgress =
            progress < 0.14
              ? ((progress * progress) / 0.14) * 0.95 + progress * 0.05
              : progress > 0.86
                ? 1 - (Math.pow(1 - progress, 2) / 0.14) * (1 - 0.86)
                : progress;
          const u = THREE.MathUtils.clamp(
            0.5 * progress + 0.5 * easeProgress,
            0,
            1,
          );

          const hoverProjects = Math.exp(-Math.pow((u - 0.46) / 0.055, 2));
          const hoverFooter = Math.exp(-Math.pow((u - 0.69) / 0.06, 2));
          const hoverWeight = Math.min(
            0.7,
            (hoverProjects + hoverFooter) * 0.55,
          );

          flight.curve.getPointAt(u, _splinePos);
          flight.curve.getTangentAt(u, _splineTangent);

          if (u > flight.returnStartFrac) {
            const returnBlend = smoothstep(flight.returnStartFrac, 1.0, u);
            const liveRect = stageBox.getBoundingClientRect();
            const vw = Math.max(window.innerWidth, 1);
            const vh = Math.max(window.innerHeight, 1);
            const lcx = liveRect.left + liveRect.width * 0.5;
            const lcy = liveRect.top + liveRect.height * 0.5;
            const liveNdcX = (lcx / vw) * 2 - 1;
            const liveNdcY = -((lcy / vh) * 2 - 1);
            const targetEndX = liveNdcX * flight.halfW;
            const targetEndY =
              liveRect.bottom < 0
                ? flight.halfH + 1.4
                : liveNdcY * flight.halfH + 0.02 * (liveRect.height / vh);

            _splinePos.x = THREE.MathUtils.lerp(
              _splinePos.x,
              targetEndX,
              returnBlend * returnBlend,
            );
            _splinePos.y = THREE.MathUtils.lerp(
              _splinePos.y,
              targetEndY,
              returnBlend * returnBlend,
            );
            _splinePos.z = THREE.MathUtils.lerp(_splinePos.z, 0, returnBlend);
          }

          if (flight.curiosityCooldown > 0) {
            flight.curiosityCooldown -= dt;
          }
          let isInteractingNow = false;
          if (flight.cursorActive && u > 0.12 && u < 0.84) {
            const dx = _splinePos.x - flight.cursorWorldX;
            const dy = _splinePos.y - flight.cursorWorldY;
            const dist = Math.hypot(dx, dy);
            if (dist < 2.6 && dist > 0.001) {
              isInteractingNow = true;
              flight.interactingTimer = 0.55;
              const push = (1 - dist / 2.6) * 0.95;
              const desiredOx = (dx / dist) * push - (dy / dist) * push * 0.45;
              const desiredOy = (dy / dist) * push + (dx / dist) * push * 0.45;
              flight.curiosityOffsetX = THREE.MathUtils.lerp(
                flight.curiosityOffsetX,
                desiredOx,
                1 - Math.exp(-5.5 * dt),
              );
              flight.curiosityOffsetY = THREE.MathUtils.lerp(
                flight.curiosityOffsetY,
                desiredOy,
                1 - Math.exp(-5.5 * dt),
              );
            }
          }

          if (!isInteractingNow) {
            if (flight.interactingTimer > 0) {
              flight.interactingTimer -= dt;
            }
            flight.curiosityOffsetX = THREE.MathUtils.lerp(
              flight.curiosityOffsetX,
              0,
              1 - Math.exp(-3.2 * dt),
            );
            flight.curiosityOffsetY = THREE.MathUtils.lerp(
              flight.curiosityOffsetY,
              0,
              1 - Math.exp(-3.2 * dt),
            );
          }

          const bobZ =
            Math.sin(flight.elapsed * 3.1) *
            0.14 *
            (1 - smoothstep(0.88, 1, u));
          flight.prevPos.copy(flight.curPos);
          flight.curPos.set(
            THREE.MathUtils.clamp(
              _splinePos.x + flight.curiosityOffsetX,
              -flight.halfW * 0.85,
              flight.halfW * 0.85,
            ),
            THREE.MathUtils.clamp(
              _splinePos.y + flight.curiosityOffsetY,
              -flight.halfH * 0.82,
              flight.halfH * 1.15,
            ),
            _splinePos.z + bobZ,
          );
          rigRef.root.position.copy(flight.curPos);

          _yAxis.subVectors(flight.curPos, flight.prevPos);
          const speedMag = _yAxis.length() / Math.max(dt, 0.004);
          if (_yAxis.lengthSq() > 1e-6) {
            _yAxis.normalize();
          } else {
            _yAxis.copy(_splineTangent).normalize();
          }

          const landingBlend = smoothstep(0.87, 1.0, u);
          if (landingBlend > 0.02) {
            _xAxis.set(0, 1, 0);
            _yAxis.lerp(_xAxis, landingBlend).normalize();
          }

          _xAxis.crossVectors(_yAxis, _dorsalHint);
          if (_xAxis.lengthSq() < 1e-4) {
            _xAxis.set(1, 0, 0);
          } else {
            _xAxis.normalize();
          }
          _zAxis.crossVectors(_xAxis, _yAxis).normalize();
          _basisMat.makeBasis(_xAxis, _yAxis, _zAxis);
          _flightQuat.setFromRotationMatrix(_basisMat);

          const crossTurn =
            flight.prevDir.x * _yAxis.y - flight.prevDir.y * _yAxis.x;
          flight.prevDir.lerp(_yAxis, 1 - Math.exp(-6 * dt)).normalize();
          const targetBank =
            THREE.MathUtils.clamp(crossTurn * 4.5, -0.52, 0.52) *
            (1 - landingBlend);
          flight.bankAngle = THREE.MathUtils.lerp(
            flight.bankAngle,
            targetBank,
            1 - Math.exp(-5.5 * dt),
          );

          const targetPitch = THREE.MathUtils.lerp(0.32, 0.28, landingBlend);
          _pitchQuat.setFromAxisAngle(_localX, targetPitch);
          _bankQuat.setFromAxisAngle(_localY, flight.bankAngle);
          _flightQuat.multiply(_pitchQuat).multiply(_bankQuat);

          rigRef.root.quaternion.slerp(
            _flightQuat,
            1 - Math.exp(-(6.8 + landingBlend * 4) * dt),
          );

          const takeoffBoost = 1 - smoothstep(0, 0.16, u);
          const climbBoost = THREE.MathUtils.clamp(_yAxis.y * 0.75, -0.35, 0.75);
          const landingSlow = smoothstep(0.86, 1.0, u);
          const speedMult =
            THREE.MathUtils.lerp(
              2.7 + takeoffBoost * 1.6 + climbBoost - hoverWeight * 0.65,
              1.0,
              landingSlow,
            ) + Math.min(0.6, speedMag * 0.12);
          kin.flutterBlend = 1;
          kin.flutterPhase += dt * 1.32 * Math.max(1.0, speedMult);

          const ampMult = THREE.MathUtils.lerp(1.45, 1.0, landingSlow);
          const beatMain =
            (Math.sin(kin.flutterPhase) * 0.52 +
              Math.sin(kin.flutterPhase * 2 - 0.5) * 0.16) *
            ampMult;
          const beatRight =
            (Math.sin(kin.flutterPhase - 0.08) * 0.52 +
              Math.sin((kin.flutterPhase - 0.08) * 2 - 0.5) * 0.16) *
            ampMult;
          const beatLowerL = Math.sin(kin.flutterPhase - 0.36) * 0.42 * ampMult;
          const beatLowerR = Math.sin(kin.flutterPhase - 0.44) * 0.42 * ampMult;

          const wingDamp = 1 - Math.exp(-7.5 * dt);
          kin.upperLeftAngle = THREE.MathUtils.lerp(
            kin.upperLeftAngle,
            0.28 + beatMain * 0.3,
            wingDamp,
          );
          kin.upperRightAngle = THREE.MathUtils.lerp(
            kin.upperRightAngle,
            -0.28 - beatRight * 0.3,
            wingDamp,
          );
          kin.lowerLeftAngle = THREE.MathUtils.lerp(
            kin.lowerLeftAngle,
            0.22 + beatLowerL * 0.24,
            wingDamp,
          );
          kin.lowerRightAngle = THREE.MathUtils.lerp(
            kin.lowerRightAngle,
            -0.22 - beatLowerR * 0.24,
            wingDamp,
          );
          kin.tipLeftAngle = THREE.MathUtils.lerp(
            kin.tipLeftAngle,
            -0.18 - beatMain * 0.12,
            wingDamp,
          );
          kin.tipRightAngle = THREE.MathUtils.lerp(
            kin.tipRightAngle,
            0.18 + beatRight * 0.12,
            wingDamp,
          );
          kin.rootScale = THREE.MathUtils.lerp(kin.rootScale, 1, wingDamp);
          kin.antennaScale = THREE.MathUtils.lerp(
            kin.antennaScale,
            1,
            wingDamp,
          );
          kin.antennaTilt = THREE.MathUtils.lerp(
            kin.antennaTilt,
            -0.06,
            wingDamp,
          );

          applyPoseToRig(0);

          flight.trailSpawnClock += dt;
          const spawnInterval = u > 0.88 ? 0.12 : 0.055;
          if (flight.trailSpawnClock >= spawnInterval && u < 0.94) {
            flight.trailSpawnClock = 0;
            spawnTrailParticle(
              flight.curPos.x,
              flight.curPos.y,
              flight.curPos.z,
            );
          }
          stepTrailParticles(dt);

          if (u >= 0.7 && !flight.footerMsgTriggered) {
            flight.footerMsgTriggered = true;
            setShowEndingMessageRef.current(true);
          }

          let nextReported: ButterflyEffectState = flight.reportedState;
          if (u < 0.12) {
            nextReported = 'takeoff';
          } else if (u >= 0.8) {
            nextReported = 'returning';
          } else if (isInteractingNow || flight.interactingTimer > 0) {
            nextReported = 'interacting';
          } else {
            nextReported = 'exploring';
          }

          if (nextReported !== flight.reportedState) {
            flight.reportedState = nextReported;
            notifyEffectStateRef.current(nextReported);
          }

          if (progress >= 1) {
            exitFullscreenFlight();
            notifyEffectStateRef.current('completed');
          } else {
            renderer.render(scene, camera);
          }
          return;
        }

        const cPhase = chaosPhaseRef.current;
        const targetChaosIntensity = staticNow
          ? 0
          : cPhase === 'instability'
            ? 0.35
            : cPhase === 'controlled'
              ? 0.85
              : cPhase === 'peak'
                ? 1.15
                : 0;
        kin.chaosIntensity = THREE.MathUtils.lerp(
          kin.chaosIntensity,
          targetChaosIntensity,
          1 - Math.exp(-3.4 * dt),
        );
        if (kin.chaosIntensity > 0.01) {
          kin.chaosFlightClock += dt * (2.4 + kin.chaosIntensity * 1.9);
        }

        const chaosFlightOffsetX =
          Math.sin(kin.chaosFlightClock * 1.15) * 0.56 * kin.chaosIntensity;
        const chaosFlightOffsetY =
          Math.cos(kin.chaosFlightClock * 1.65) * 0.34 * kin.chaosIntensity;
        const chaosFlightOffsetZ =
          Math.sin(kin.chaosFlightClock * 0.9) * 0.45 * kin.chaosIntensity;
        kin.chaosFlightX = THREE.MathUtils.lerp(
          kin.chaosFlightX,
          chaosFlightOffsetX,
          d,
        );
        kin.chaosFlightY = THREE.MathUtils.lerp(
          kin.chaosFlightY,
          chaosFlightOffsetY,
          d,
        );
        kin.chaosFlightZ = THREE.MathUtils.lerp(
          kin.chaosFlightZ,
          chaosFlightOffsetZ,
          d,
        );

        const chaosRotX =
          Math.sin(kin.chaosFlightClock * 1.4) * 0.28 * kin.chaosIntensity;
        const chaosRotY =
          Math.cos(kin.chaosFlightClock * 1.1) * 0.52 * kin.chaosIntensity;
        const chaosRotZ =
          Math.sin(kin.chaosFlightClock * 1.7) * 0.38 * kin.chaosIntensity;

        const targetScale = bodyReady ? 1 : 0.48;
        const targetRootX =
          (bodyReady ? 0.28 : 0.52) +
          pointerTiltRef.current.y * 0.12 +
          chaosRotX;
        const targetRootY =
          (bodyReady ? -0.06 : 0.14) +
          pointerTiltRef.current.x * 0.18 +
          chaosRotY;
        const targetRootZ = (bodyReady ? 0.12 : 0.22) + chaosRotZ;

        kin.rootScale = THREE.MathUtils.lerp(kin.rootScale, targetScale, d);
        kin.rootRotX = THREE.MathUtils.lerp(kin.rootRotX, targetRootX, d);
        kin.rootRotY = THREE.MathUtils.lerp(kin.rootRotY, targetRootY, d);
        kin.rootRotZ = THREE.MathUtils.lerp(kin.rootRotZ, targetRootZ, d);

        if (isComplete && !staticNow) {
          kin.flutterBlend = THREE.MathUtils.lerp(
            kin.flutterBlend,
            1,
            1 - Math.exp(-2.2 * dt),
          );
          const speedMult =
            1 + kin.chaosIntensity * 5.2 + clickShiverRef.current * 2.8;
          kin.flutterPhase += dt * 1.18 * speedMult;
        } else {
          kin.flutterBlend = THREE.MathUtils.lerp(kin.flutterBlend, 0, d);
          if (!isComplete) kin.flutterPhase = 0;
        }

        const ampMult =
          1 + kin.chaosIntensity * 0.95 + clickShiverRef.current * 0.28;

        const beatMain =
          (Math.sin(kin.flutterPhase) * 0.5 +
            Math.sin(kin.flutterPhase * 2 - 0.5) * 0.16) *
          kin.flutterBlend *
          ampMult;
        const beatRight =
          (Math.sin(kin.flutterPhase - 0.08) * 0.5 +
            Math.sin((kin.flutterPhase - 0.08) * 2 - 0.5) * 0.16) *
          kin.flutterBlend *
          ampMult;
        const beatLowerL =
          Math.sin(kin.flutterPhase - 0.38) * 0.42 * kin.flutterBlend * ampMult;
        const beatLowerR =
          Math.sin(kin.flutterPhase - 0.46) * 0.42 * kin.flutterBlend * ampMult;

        const tUpperL = (leftUpperOpen ? 0.28 : 1.44) + beatMain * 0.26;
        const tUpperR = (rightUpperOpen ? -0.28 : -1.44) - beatRight * 0.26;
        const tLowerL = (leftLowerOpen ? 0.22 : 1.4) + beatLowerL * 0.22;
        const tLowerR = (rightLowerOpen ? -0.22 : -1.4) - beatLowerR * 0.22;

        const tTipL = (leftUpperOpen ? -0.18 : -1.9) - beatMain * 0.11;
        const tTipR = (rightUpperOpen ? 0.18 : 1.9) + beatRight * 0.11;

        const wingDamp = staticNow ? 1 : 1 - Math.exp(-5.8 * dt);
        kin.upperLeftAngle = THREE.MathUtils.lerp(
          kin.upperLeftAngle,
          tUpperL,
          wingDamp,
        );
        kin.upperRightAngle = THREE.MathUtils.lerp(
          kin.upperRightAngle,
          tUpperR,
          wingDamp,
        );
        kin.lowerLeftAngle = THREE.MathUtils.lerp(
          kin.lowerLeftAngle,
          tLowerL,
          wingDamp,
        );
        kin.lowerRightAngle = THREE.MathUtils.lerp(
          kin.lowerRightAngle,
          tLowerR,
          wingDamp,
        );
        kin.tipLeftAngle = THREE.MathUtils.lerp(
          kin.tipLeftAngle,
          tTipL,
          wingDamp,
        );
        kin.tipRightAngle = THREE.MathUtils.lerp(
          kin.tipRightAngle,
          tTipR,
          wingDamp,
        );

        kin.antennaScale = THREE.MathUtils.lerp(
          kin.antennaScale,
          isComplete ? 1 : 0.16,
          wingDamp,
        );
        kin.antennaTilt = THREE.MathUtils.lerp(
          kin.antennaTilt,
          isComplete ? -0.06 : 1.05,
          wingDamp,
        );

        const floatY =
          isComplete && !staticNow
            ? Math.sin(kin.flutterPhase * 0.85) * 0.065
            : 0;

        applyPoseToRig(floatY);
        renderer.render(scene, camera);
      };

      const scheduleTick = () => {
        const keepAnimating =
          !isPageHidden && (isVisibleRef.current || flight.active);
        if (isDisposed || !keepAnimating || isStaticRef.current) {
          frameId = 0;
          return;
        }
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      const tick = () => {
        if (isDisposed) return;
        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        stepAndRender(dt);
        scheduleTick();
      };

      const startOrRenderOnce = () => {
        syncTheme();
        if (isStaticRef.current) {
          kin.rootScale = 1;
          kin.rootRotX = 0.28;
          kin.rootRotY = -0.08;
          kin.rootRotZ = 0.12;
          kin.upperLeftAngle = 0.28;
          kin.upperRightAngle = -0.28;
          kin.lowerLeftAngle = 0.22;
          kin.lowerRightAngle = -0.22;
          kin.tipLeftAngle = -0.18;
          kin.tipRightAngle = 0.18;
          kin.antennaScale = 1;
          kin.antennaTilt = -0.06;
          kin.flutterBlend = 0;
          applyPoseToRig(0);
          renderer.render(scene, camera);
          return;
        }

        if (isPageHidden) {
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
          frameId = 0;
          return;
        }

        if ((isVisibleRef.current || flight.active) && frameId === 0) {
          lastTime = performance.now();
          stepAndRender(0.016);
          scheduleTick();
        } else if (!isVisibleRef.current && !flight.active) {
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
          frameId = 0;
        }
      };

      sceneSyncRef.current = startOrRenderOnce;

      const onVisibilityChange = () => {
        isPageHidden = document.hidden;
        if (isDisposed) return;
        if (isPageHidden) {
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
          frameId = 0;
        } else {
          lastTime = performance.now();
          startOrRenderOnce();
        }
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      const resizeObserver = new ResizeObserver((entries) => {
        if (flight.active) return;
        const entry = entries[0];
        if (!entry || isDisposed) return;
        const w = Math.max(Math.round(entry.contentRect.width), 100);
        const h = Math.max(Math.round(entry.contentRect.height), 100);
        if (resizeRafId) cancelAnimationFrame(resizeRafId);
        resizeRafId = requestAnimationFrame(() => {
          resizeRafId = 0;
          if (isDisposed || flight.active) return;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(getCappedDpr(isSoftwareGl));
          renderer.setSize(w, h, false);
          if (isStaticRef.current) {
            renderer.render(scene, camera);
          }
        });
      });
      resizeObserver.observe(mount);

      // Catch up immediately if Butterfly Effect flight was triggered while scene initialized
      if (!isStaticRef.current && effectStateRef.current === 'takeoff') {
        enterFullscreenFlight();
      }
      startOrRenderOnce();
      setHasFirstFrame(true);

      teardownSceneControls = () => {
        resizeObserver.disconnect();
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('pointermove', onWindowPointerMove);
        window.removeEventListener('touchstart', onWindowTouchMove);
        window.removeEventListener('touchmove', onWindowTouchMove);
      };
    };

    let teardownSceneControls: (() => void) | null = null;

    const buildMaterialsAndRig = () => {
      if (isDisposed) return;

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envTarget.texture;
      roomEnv.dispose();
      pmremGenerator.dispose();

      const maxAniso = isSoftwareGl
        ? 1
        : renderer.capabilities.getMaxAnisotropy();
      materials = createPaperMaterialSet(themeRef.current, maxAniso);
      rig = buildOrigamiButterflyRig(materials);
      scene.add(rig.root);

      trailGeo = createTrailShardGeometry();
      trailMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.52,
        metalness: 0.08,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.88,
        emissive: new THREE.Color(
          BUTTERFLY_EFFECT_THEMES[themeRef.current].emissiveHex,
        ),
        emissiveIntensity:
          BUTTERFLY_EFFECT_THEMES[themeRef.current].emissiveIntensity,
      });
      trailMesh = new THREE.InstancedMesh(trailGeo, trailMat, trailMax);
      trailMesh.frustumCulled = false;
      trailMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      trailMesh.visible = false;
      scene.add(trailMesh);

      trailPool = Array.from({length: trailMax}, () => ({
        active: false,
        age: 0,
        maxAge: 1,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        rz: 0,
        vrx: 0,
        vry: 0,
        vrz: 0,
        scale: 0,
      }));
    };

    // Spread environment/material texture creation and shader compile across rAF frames
    // unless a flight takeoff is already requested, keeping main-thread tasks short.
    if (effectStateRef.current === 'takeoff') {
      buildMaterialsAndRig();
      finalizeSetupAndStart();
    } else {
      setupRafId = requestAnimationFrame(() => {
        if (isDisposed) return;
        buildMaterialsAndRig();
        setupRafId = requestAnimationFrame(() => {
          if (isDisposed) return;
          finalizeSetupAndStart();
        });
      });
    }

    return () => {
      isDisposed = true;
      sceneSyncRef.current = null;
      flightSyncRef.current = null;
      cancelAnimationFrame(setupRafId);
      cancelAnimationFrame(frameId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      window.clearTimeout(frameId);
      teardownSceneControls?.();

      if (rig) {
        for (const geo of rig.disposables) {
          geo.dispose();
        }
      }
      trailGeo?.dispose();
      trailMat?.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      if (materials) {
        disposePaperMaterialSet(materials);
      }
      envTarget?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isStaticMode || effectState !== 'idle') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerTiltRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    pointerTiltRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const handlePointerLeave = () => {
    pointerTiltRef.current.x = 0;
    pointerTiltRef.current.y = 0;
  };

  const step = STAGE_INDEX[stage];
  const isBodyReady = step >= 1;
  const isLeftUpperOpen = step >= 2;
  const isRightUpperOpen = step >= 3;
  const isLeftLowerOpen = step >= 4;
  const isFlyingAway =
    !isStaticMode && effectState !== 'idle' && effectState !== 'completed';

  return (
    <div
      ref={containerRef}
      className="origami-butterfly-stage flex flex-col items-center select-none w-full"
    >
      {/* Exhibition Stage (Exact Preserved Dimensions) */}
      <div
        ref={stageBoxRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onMouseDown={(e) => {
          if (e.detail >= 2) e.preventDefault();
        }}
        onClick={(e) => registerButterflyClick(e)}
        className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[540px] h-[270px] sm:h-[360px] lg:h-[430px] flex items-center justify-center cursor-pointer"
        aria-label="Interactive three-dimensional lavender origami butterfly sculpture"
        role="img"
      >
        {/* Subtle click feedback ripple on butterfly interaction */}
        {butterflyPulseTick > 0 && effectState === 'idle' && (
          <span
            key={butterflyPulseTick}
            aria-hidden="true"
            className="chaos-logo-pulse pointer-events-none absolute w-24 h-24 rounded-full"
          />
        )}

        {/* Soft natural directional ambient shadow on the paper background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#514064]/15 blur-2xl"
          style={{
            width: isLeftUpperOpen
              ? isRightUpperOpen
                ? '74%'
                : '52%'
              : '24%',
            height: isLeftLowerOpen ? '54%' : '22%',
            opacity: isFlyingAway ? 0 : isBodyReady ? 0.85 : 0.55,
            transition: isStaticMode
              ? 'none'
              : 'all 750ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Keep crisp vector butterfly visible until first WebGL frame renders or if WebGL fails */}
        {(webglFailed || !hasFirstFrame) && (
          <svg
            viewBox="0 0 240 200"
            className={`w-60 h-52 ${
              webglFailed
                ? 'relative z-10 transition-transform duration-700'
                : 'pointer-events-none absolute inset-0 m-auto z-[5]'
            } ${webglFailed && isFlyingAway ? '-translate-y-6 scale-105' : ''}`}
            aria-hidden="true"
          >
            <polygon
              points="120,96 42,26 24,84 68,120"
              fill="#DCCEF0"
              stroke="#514064"
              strokeWidth="1.1"
            />
            <polygon
              points="120,96 198,26 216,84 172,120"
              fill="#C8B6E2"
              stroke="#514064"
              strokeWidth="1.1"
            />
            <polygon
              points="120,104 52,110 74,168 120,144"
              fill="#A99ACF"
              stroke="#514064"
              strokeWidth="1.1"
            />
            <polygon
              points="120,104 188,110 166,168 120,144"
              fill="#B79BBE"
              stroke="#514064"
              strokeWidth="1.1"
            />
            <polygon
              points="120,64 126,102 120,156 114,102"
              fill="#514064"
            />
          </svg>
        )}

        {/* Isolated Three.js WebGL Mount (reused seamlessly for full-viewport flight) */}
        {!webglFailed && (
          <div
            ref={canvasMountRef}
            className="relative z-10 w-full h-full"
          />
        )}
      </div>

      {/* Exhibition Caption + Quiet Replay Unfolding Control */}
      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-[13px] sm:text-[14px] tracking-wide text-[#514064]">
        <span
          style={{fontFamily: 'var(--font-note)'}}
          className="text-xl text-[#514064] font-medium"
        >
          lavender paper · folded sculpture
        </span>
        {!isStaticMode && (
          <>
            <span aria-hidden="true" className="text-[#72627F]">
              ·
            </span>
            <button
              type="button"
              disabled={isFlyingAway}
              onClick={() => setRunId((n) => n + 1)}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#352744] hover:text-[#5E478C] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514064] px-2 py-1 rounded-[4px]"
              title="Replay origami unfolding sequence"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay unfolding</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default OrigamiButterflyScene;
