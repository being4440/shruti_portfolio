import {useEffect, useRef, useState} from 'react';
import {RotateCcw} from 'lucide-react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {PortfolioTheme, useTheme} from '../context/ThemeContext';
import {useViewportAndMotion} from '../hooks/useViewportAndMotion';
import {buildOrigamiButterflyRig} from '../three/origamiButterflyGeometry';
import {
  applyThemeToPaperMaterials,
  createPaperMaterialSet,
  disposePaperMaterialSet,
  PaperMaterialSet,
} from '../three/origamiPaperMaterial';

interface OrigamiButterflyProps {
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

// Module-scoped reusable helpers to guarantee zero GC allocations per frame
const _targetQuat = new THREE.Quaternion();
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

/**
 * The Grand 3D Origami Butterfly (Three.js PBR Folded Cardstock Sculpture)
 * Constructed from multi-faceted 3D triangular paper slabs with physical edge
 * thickness, procedural cardstock fiber normal/roughness maps, RoomEnvironment
 * studio reflections, real-time shadow casting, step-by-step unfolding reveal,
 * and serene wing-beat kinematics.
 */
export function OrigamiButterfly({
  onSettled,
  staticOpen = false,
}: OrigamiButterflyProps) {
  const {theme} = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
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

  // Live mutable refs so React state & theme changes never rebuild WebGL context
  const stageRef = useRef<UnfoldStage>(stage);
  stageRef.current = stage;
  const isVisibleRef = useRef(isVisible);
  isVisibleRef.current = isVisible;
  const isStaticRef = useRef(isStaticMode);
  isStaticRef.current = isStaticMode;
  const themeRef = useRef<PortfolioTheme>(theme);
  themeRef.current = theme;
  const pointerTiltRef = useRef({x: 0, y: 0});
  const onSettledRef = useRef(onSettled);
  onSettledRef.current = onSettled;

  // Trigger render callback reference for theme/resize/static updates
  const sceneSyncRef = useRef<(() => void) | null>(null);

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
  }, [theme, stage, isStaticMode, isVisible]);

  // Initialize Three.js Scene once inside isolated canvasMountRef
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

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
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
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
      50,
    );
    camera.position.set(0, 0.08, 6.25);
    camera.lookAt(0, 0.02, 0);
    renderer.setSize(initialW, initialH, false);

    // Procedural studio environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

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

    // Transparent cast shadow backdrop catching real-time wing shadows
    const shadowPlaneGeo = new THREE.PlaneGeometry(10, 10);
    const shadowPlaneMat = new THREE.ShadowMaterial({opacity: 0.12});
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.position.set(0, -0.1, -1.2);
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Build 3D Folded Origami Butterfly Rig
    const maxAniso = isSoftwareGl
      ? 1
      : renderer.capabilities.getMaxAnisotropy();
    const materials: PaperMaterialSet = createPaperMaterialSet(
      themeRef.current,
      maxAniso,
    );
    const rig = buildOrigamiButterflyRig(materials);
    scene.add(rig.root);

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
    };

    const applyPoseToRig = (yOffset: number) => {
      rig.root.scale.setScalar(kin.rootScale);
      rig.root.position.set(0, yOffset, 0);
      rig.root.rotation.set(kin.rootRotX, kin.rootRotY, kin.rootRotZ);

      rig.leftForewing.rotation.y = kin.upperLeftAngle;
      rig.rightForewing.rotation.y = kin.upperRightAngle;
      rig.leftHindwing.rotation.y = kin.lowerLeftAngle;
      rig.rightHindwing.rotation.y = kin.lowerRightAngle;

      _targetQuat.setFromAxisAngle(rig.leftTipAxis, kin.tipLeftAngle);
      rig.leftTip.quaternion.copy(_targetQuat);
      _targetQuat.setFromAxisAngle(rig.rightTipAxis, kin.tipRightAngle);
      rig.rightTip.quaternion.copy(_targetQuat);

      rig.leftAntenna.scale.set(1, kin.antennaScale, 1);
      rig.rightAntenna.scale.set(1, kin.antennaScale, 1);
      rig.leftAntenna.rotation.x = kin.antennaTilt;
      rig.rightAntenna.rotation.x = kin.antennaTilt;
    };

    let lastAppliedTheme: PortfolioTheme = themeRef.current;
    const syncTheme = () => {
      if (lastAppliedTheme !== themeRef.current) {
        lastAppliedTheme = themeRef.current;
        applyThemeToPaperMaterials(materials, lastAppliedTheme);
        hemiLight.color.setHex(_hemiSky[lastAppliedTheme]);
        hemiLight.groundColor.setHex(_hemiGround[lastAppliedTheme]);
      }
    };

    let frameId = 0;
    let isDisposed = false;
    let lastTime = performance.now();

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

      // Damped exponential kinematics (matches physical paper inertia)
      const d = staticNow ? 1 : 1 - Math.exp(-5.4 * dt);

      const targetScale = bodyReady ? 1 : 0.48;
      const targetRootX = (bodyReady ? 0.28 : 0.52) + pointerTiltRef.current.y * 0.12;
      const targetRootY = (bodyReady ? -0.06 : 0.14) + pointerTiltRef.current.x * 0.18;
      const targetRootZ = bodyReady ? 0.12 : 0.22;

      kin.rootScale = THREE.MathUtils.lerp(kin.rootScale, targetScale, d);
      kin.rootRotX = THREE.MathUtils.lerp(kin.rootRotX, targetRootX, d);
      kin.rootRotY = THREE.MathUtils.lerp(kin.rootRotY, targetRootY, d);
      kin.rootRotZ = THREE.MathUtils.lerp(kin.rootRotZ, targetRootZ, d);

      // Gentle wing-beat flutter once unfolded
      if (isComplete && !staticNow) {
        kin.flutterBlend = THREE.MathUtils.lerp(
          kin.flutterBlend,
          1,
          1 - Math.exp(-2.2 * dt),
        );
        kin.flutterPhase += dt * 1.18;
      } else {
        kin.flutterBlend = THREE.MathUtils.lerp(kin.flutterBlend, 0, d);
        if (!isComplete) kin.flutterPhase = 0;
      }

      // Smooth asymmetrical natural origami wing beat
      const beatMain =
        (Math.sin(kin.flutterPhase) * 0.5 +
          Math.sin(kin.flutterPhase * 2 - 0.5) * 0.16) *
        kin.flutterBlend;
      const beatRight =
        (Math.sin(kin.flutterPhase - 0.08) * 0.5 +
          Math.sin((kin.flutterPhase - 0.08) * 2 - 0.5) * 0.16) *
        kin.flutterBlend;
      const beatLowerL = Math.sin(kin.flutterPhase - 0.38) * 0.42 * kin.flutterBlend;
      const beatLowerR = Math.sin(kin.flutterPhase - 0.46) * 0.42 * kin.flutterBlend;

      const tUpperL = (leftUpperOpen ? 0.28 : 1.44) + beatMain * 0.26;
      const tUpperR = (rightUpperOpen ? -0.28 : -1.44) - beatRight * 0.26;
      const tLowerL = (leftLowerOpen ? 0.22 : 1.4) + beatLowerL * 0.22;
      const tLowerR = (rightLowerOpen ? -0.22 : -1.4) - beatLowerR * 0.22;

      const tTipL = (leftUpperOpen ? -0.18 : -1.9) - beatMain * 0.11;
      const tTipR = (rightUpperOpen ? 0.18 : 1.9) + beatRight * 0.11;

      const wingDamp = staticNow ? 1 : 1 - Math.exp(-5.8 * dt);
      kin.upperLeftAngle = THREE.MathUtils.lerp(kin.upperLeftAngle, tUpperL, wingDamp);
      kin.upperRightAngle = THREE.MathUtils.lerp(kin.upperRightAngle, tUpperR, wingDamp);
      kin.lowerLeftAngle = THREE.MathUtils.lerp(kin.lowerLeftAngle, tLowerL, wingDamp);
      kin.lowerRightAngle = THREE.MathUtils.lerp(kin.lowerRightAngle, tLowerR, wingDamp);
      kin.tipLeftAngle = THREE.MathUtils.lerp(kin.tipLeftAngle, tTipL, wingDamp);
      kin.tipRightAngle = THREE.MathUtils.lerp(kin.tipRightAngle, tTipR, wingDamp);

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
      if (isDisposed || !isVisibleRef.current || isStaticRef.current) {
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
        // Snap immediately to open 3D pose on reduced-motion / static mode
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

      if (isVisibleRef.current && frameId === 0) {
        lastTime = performance.now();
        stepAndRender(0.016);
        scheduleTick();
      } else if (!isVisibleRef.current) {
        cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        frameId = 0;
      }
    };

    sceneSyncRef.current = startOrRenderOnce;

    // ResizeObserver keeps projection crisp across responsive breakpoints
    // Deferred via rAF so canvas dimension updates never re-trigger ResizeObserver in the same frame
    let resizeRafId = 0;
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || isDisposed) return;
      const w = Math.max(Math.round(entry.contentRect.width), 100);
      const h = Math.max(Math.round(entry.contentRect.height), 100);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        if (isDisposed) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        if (isStaticRef.current) {
          renderer.render(scene, camera);
        }
      });
    });
    resizeObserver.observe(mount);

    startOrRenderOnce();

    return () => {
      isDisposed = true;
      sceneSyncRef.current = null;
      cancelAnimationFrame(frameId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();

      for (const geo of rig.disposables) {
        geo.dispose();
      }
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      disposePaperMaterialSet(materials);
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isStaticMode) return;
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

  return (
    <div
      ref={containerRef}
      className="origami-butterfly-stage flex flex-col items-center select-none w-full"
    >
      {/* Exhibition Stage (Exact Preserved Dimensions) */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[540px] h-[270px] sm:h-[360px] lg:h-[430px] flex items-center justify-center"
        aria-label="Interactive three-dimensional lavender origami butterfly sculpture"
        role="img"
      >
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
            opacity: isBodyReady ? 0.85 : 0.55,
            transition: isStaticMode
              ? 'none'
              : 'all 850ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Isolated Three.js WebGL Mount */}
        {!webglFailed ? (
          <div
            ref={canvasMountRef}
            className="relative z-10 w-full h-full"
          />
        ) : (
          <svg
            viewBox="0 0 240 200"
            className="w-60 h-52 relative z-10"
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
              onClick={() => setRunId((n) => n + 1)}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#352744] hover:text-[#5E478C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514064] px-2 py-1 rounded-[4px]"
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
