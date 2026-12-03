import {useEffect, useMemo, useRef, useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import type {PortfolioTheme} from '../context/ThemeContext';
import type {
  PortfolioSnapshotCapture,
  SampledFragmentSpec,
} from '../three/universe/domFragmentSampler';
import {
  createCompactPaperFragmentGeometry,
  createHandCrumpledBallAssembly,
} from '../three/universe/paperUniverseGeometry';
import {
  createUniverseMaterialBundle,
  UNIVERSE_PALETTES,
} from '../three/universe/paperUniverseMaterials';

export type PaperUniverseMode = 'collapsing' | 'universe' | 'restoring';

interface PaperUniverseCanvasProps {
  mode: PaperUniverseMode;
  theme: PortfolioTheme;
  snapshot: PortfolioSnapshotCapture | null;
  onCollapseBackgroundSolid?: () => void;
  onCollapseComplete: () => void;
  onRequestRestore: () => void;
  onRestoreComplete: () => void;
}

// Reusable scratch vectors/quaternions (zero per-frame GC allocation)
const _v3A = new THREE.Vector3();
const _v3B = new THREE.Vector3();
const _color = new THREE.Color();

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

function easeOutCubic(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/** Gentle 2-bounce damped settle curve on [0..1] */
function dampedDrop(u: number): number {
  const t = Math.max(0, Math.min(1, u));
  if (t < 0.52) {
    const p = t / 0.52;
    return 1 - p * p;
  }
  if (t < 0.78) {
    const p = (t - 0.52) / 0.26;
    return Math.sin(p * Math.PI) * 0.16;
  }
  if (t < 0.94) {
    const p = (t - 0.78) / 0.16;
    return Math.sin(p * Math.PI) * 0.04;
  }
  return 0;
}

export function PaperUniverseCanvas({
  mode,
  theme,
  snapshot,
  onCollapseBackgroundSolid,
  onCollapseComplete,
  onRequestRestore,
  onRestoreComplete,
}: PaperUniverseCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const palette = useMemo(
    () => UNIVERSE_PALETTES[theme] ?? UNIVERSE_PALETTES.lavender,
    [theme],
  );

  const modeRef = useRef<PaperUniverseMode>(mode);
  const modeStartRef = useRef<number>(performance.now());
  const callbacksRef = useRef({
    onCollapseBackgroundSolid,
    onCollapseComplete,
    onRestoreComplete,
  });
  callbacksRef.current = {
    onCollapseBackgroundSolid,
    onCollapseComplete,
    onRestoreComplete,
  };

  useEffect(() => {
    modeRef.current = mode;
    modeStartRef.current = performance.now();
  }, [mode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: isSoftwareGl ? 'default' : 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = Math.max(320, container.clientWidth || window.innerWidth);
    const height = Math.max(320, container.clientHeight || window.innerHeight);

    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = palette.isDark ? 1.08 : 1.02;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const scene = new THREE.Scene();

    // Camera positioned cleanly at z = 3.25 with fov 38 so the ~1.04-unit ball is prominent, centered, and crisp
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    const REST_CAM_Z = 3.25;
    const COLLAPSE_CAM_Z = 5.4;
    camera.position.set(0, 0.06, modeRef.current === 'collapsing' ? COLLAPSE_CAM_Z : REST_CAM_Z);
    camera.lookAt(0, 0, 0);

    // PMREM studio environment lighting
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Soft photography studio 3-point lighting tuned per theme background
    const ambientLight = new THREE.AmbientLight(
      palette.fillSkyHex,
      palette.isDark ? 0.35 : 0.45,
    );
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(
      palette.fillSkyHex,
      palette.fillGroundHex,
      palette.isDark ? 0.85 : 1.05,
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(
      palette.keyLightHex,
      palette.isDark ? 2.1 : 1.85,
    );
    keyLight.position.set(-2.8, 4.2, 3.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -1.6;
      keyLight.shadow.camera.right = 1.6;
      keyLight.shadow.camera.top = 1.6;
      keyLight.shadow.camera.bottom = -1.6;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.015;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(
      palette.fillGroundHex,
      palette.isDark ? 0.72 : 0.65,
    );
    fillLight.position.set(3.2, -1.6, 2.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(
      palette.rimLightHex,
      palette.isDark ? 1.35 : 0.78,
    );
    rimLight.position.set(2.4, 2.0, -3.4);
    scene.add(rimLight);

    const atlasTex =
      snapshot?.atlasTexture ??
      new THREE.CanvasTexture(document.createElement('canvas'));
    const materials = createUniverseMaterialBundle(
      theme,
      atlasTex,
      maxAnisotropy,
    );

    // Subtle floating drop-shadow directly beneath the ball (no horizontal platform or plane edges)
    const contactShadowGeo = new THREE.PlaneGeometry(1.75, 1.75);
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: materials.contactShadowTexture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const contactShadowPlane = new THREE.Mesh(contactShadowGeo, contactShadowMat);
    contactShadowPlane.rotation.x = -Math.PI * 0.5;
    contactShadowPlane.position.set(0, -0.78, 0);
    scene.add(contactShadowPlane);

    // 1. Central ~1.04-Unit Diameter Hand-Crumpled 3D Lavender Paper Ball
    const ballGroup = new THREE.Group();
    const assembly = createHandCrumpledBallAssembly(0.5);

    const coreMesh = new THREE.Mesh(
      assembly.coreGeo,
      materials.crumpledBallCoreMat,
    );
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = true;
    coreMesh.morphTargetInfluences = [0];

    const layerMesh = new THREE.Mesh(
      assembly.layerGeo,
      materials.crumpledBallLayerMat,
    );
    layerMesh.castShadow = !isSoftwareGl;
    layerMesh.receiveShadow = true;
    layerMesh.morphTargetInfluences = [0];

    const deepMesh = new THREE.Mesh(
      assembly.deepValleyGeo,
      materials.crumpledBallDeepMat,
    );
    deepMesh.receiveShadow = true;
    deepMesh.morphTargetInfluences = [0];

    const creaseEdges = new THREE.LineSegments(
      assembly.creaseEdgeGeo,
      materials.creaseEdgeMat,
    );

    ballGroup.add(coreMesh, layerMesh, deepMesh, creaseEdges);
    ballGroup.visible = modeRef.current === 'universe';
    scene.add(ballGroup);

    // 2. Hundreds of Compact Independent 3D Paper Fragments (NO stretched planes!)
    const fragSpecs: SampledFragmentSpec[] = snapshot?.fragments ?? [];
    const fragGroup = new THREE.Group();
    scene.add(fragGroup);

    // Compute exact viewport frustum bounds at z=0 for COLLAPSE_CAM_Z
    const halfHCollapse =
      Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * COLLAPSE_CAM_Z;
    const halfWCollapse = halfHCollapse * camera.aspect;

    interface FragRuntime {
      mesh: THREE.Mesh;
      geo: THREE.BufferGeometry;
      mat: THREE.MeshPhysicalMaterial;
      homePos: THREE.Vector3;
      theta0: number;
      phi0: number;
      swirlTurns: number;
      depthArc: number;
      spinAxis: THREE.Vector3;
      spinSpeed: number;
      delay: number;
      targetPoint: THREE.Vector3;
    }

    const fragRuntimes: FragRuntime[] = fragSpecs.map((spec, idx) => {
      // Compact aspect-balanced world dimensions baked right into geometry (mesh.scale stays 1,1,1)
      const worldW = Math.min(0.46, Math.max(0.14, spec.fracW * halfWCollapse * 2));
      const worldH = Math.min(0.42, Math.max(0.13, spec.fracH * halfHCollapse * 2));

      const geo = createCompactPaperFragmentGeometry(
        spec.shapeKind,
        spec.tileIndex,
        worldW,
        worldH,
        0.009,
      );
      const mat = materials.fragmentMat.clone();
      mat.color.copy(spec.tintColor).lerp(_color.setHex(0xffffff), 0.35);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.morphTargetInfluences = [0];

      const homePos = new THREE.Vector3(
        spec.ndcX * halfWCollapse,
        spec.ndcY * halfHCollapse,
        spec.depthBias,
      );
      mesh.position.copy(homePos);
      fragGroup.add(mesh);

      // Independent 3D convergence target inside the 0.5-radius ball
      const phi = Math.acos(1 - 2 * ((idx + 0.5) / Math.max(1, fragSpecs.length)));
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const rIn = 0.18 + (spec.seed * 0.28);
      const targetPoint = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * rIn,
        Math.cos(phi) * rIn,
        Math.sin(phi) * Math.sin(theta) * rIn,
      );

      const spinAxis = new THREE.Vector3(
        Math.sin(idx * 2.13 + 0.4),
        Math.cos(idx * 1.47 + 0.9),
        Math.sin(idx * 0.89 + 1.7),
      ).normalize();

      return {
        mesh,
        geo,
        mat,
        homePos,
        theta0: theta,
        phi0: phi,
        swirlTurns: (idx % 2 === 0 ? 1 : -1) * (1.2 + spec.seed * 1.6),
        depthArc: (spec.seed - 0.5) * 2.4,
        spinAxis,
        spinSpeed: 3.0 + spec.seed * 5.2,
        delay: spec.seed * 0.48,
        targetPoint,
      };
    });

    // Pointer gentle tilt response (only in universe state)
    const pointerNdc = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    let resizeRafId = 0;
    const handleResize = () => {
      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        if (disposed) return;
        const w = Math.max(320, container.clientWidth || window.innerWidth);
        const h = Math.max(320, container.clientHeight || window.innerHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      });
    };
    window.addEventListener('resize', handleResize);

    renderer.compile(scene, camera);

    const glCtx = isSoftwareGl ? renderer.getContext() : null;
    const afterDraw = (cb: () => void) => {
      if (glCtx && 'fenceSync' in glCtx) {
        const g2 = glCtx as WebGL2RenderingContext;
        const fence = g2.fenceSync(g2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        g2.flush();
        const poll = () => {
          if (disposed) return;
          if (!fence) {
            cb();
            return;
          }
          const st = g2.getSyncParameter(fence, g2.SYNC_STATUS);
          if (st === g2.SIGNALED) {
            g2.deleteSync(fence);
            cb();
          } else {
            rafId = window.requestAnimationFrame(poll);
          }
        };
        rafId = window.requestAnimationFrame(poll);
      } else {
        rafId = window.requestAnimationFrame(cb);
      }
    };

    let disposed = false;
    let rafId = 0;
    let prevTime = performance.now();
    let collapseBgNotified = false;
    let collapseDoneFired = false;
    let restoreDoneFired = false;
    let currentBallY = 0;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      const curMode = modeRef.current;
      const elapsedMode = (now - modeStartRef.current) / 1000;
      const totalTime = now / 1000;

      if (curMode !== 'collapsing') {
        collapseBgNotified = false;
        collapseDoneFired = false;
      }
      if (curMode !== 'restoring') restoreDoneFired = false;

      smoothPointer.x = THREE.MathUtils.damp(
        smoothPointer.x,
        pointerNdc.x,
        4.0,
        dt,
      );
      smoothPointer.y = THREE.MathUtils.damp(
        smoothPointer.y,
        pointerNdc.y,
        4.0,
        dt,
      );

      if (curMode === 'collapsing') {
        // ===================================================================
        // CRUMBLE SEQUENCE (5.2s total):
        // Stage 1 (0.0 - 1.1s): Disintegration & independent 3D detachment
        // Stage 2 (1.1 - 3.5s): 3D inward spherical/orbital collapse & fold
        // Stage 3 (3.5 - 5.2s): Compact 1-unit crumpled ball forms + fragments absorbed 100%
        // ===================================================================
        const t = elapsedMode;

        const bgAlpha = easeInOutCubic((t - 0.85) / 1.85);
        if (bgLayerRef.current) {
          bgLayerRef.current.style.opacity = bgAlpha.toFixed(3);
        }
        if (bgAlpha > 0.72 && !collapseBgNotified) {
          collapseBgNotified = true;
          callbacksRef.current.onCollapseBackgroundSolid?.();
        }

        // Camera smoothly glides from wide page capture (5.4) into sculptural framing (3.25)
        const camProgress = easeInOutCubic(Math.max(0, (t - 1.4) / 3.4));
        camera.position.set(
          0,
          0.06,
          THREE.MathUtils.lerp(COLLAPSE_CAM_Z, REST_CAM_Z, camProgress),
        );
        camera.lookAt(0, 0, 0);

        // Animate all ~240 compact independent 3D fragments
        const hideAllFragments = t >= 4.45;
        fragGroup.visible = !hideAllFragments;

        if (!hideAllFragments) {
          for (let i = 0; i < fragRuntimes.length; i++) {
            const f = fragRuntimes[i];
            const detachStart = 0.45 + f.delay;

            if (t < detachStart) {
              // Subtle pre-detachment paper shiver
              const trem = Math.min(1, t / 0.45) * 0.014;
              f.mesh.visible = true;
              f.mesh.position.set(
                f.homePos.x + Math.sin(t * 46 + i) * trem,
                f.homePos.y + Math.cos(t * 42 + i * 2) * trem,
                f.homePos.z,
              );
              f.mesh.rotation.set(0, 0, 0);
              f.mesh.scale.setScalar(1);
              f.mesh.morphTargetInfluences![0] = 0;
              f.mat.opacity = 1;
            } else {
              const flyU = Math.min(1, (t - detachStart) / 3.45);
              const pullE = easeInOutCubic(flyU);

              // Curved 3D trajectory sweeping through Z depth + orbiting inward
              const orbitAngle = f.theta0 + flyU * Math.PI * f.swirlTurns;
              const arcEnvelope = Math.sin(flyU * Math.PI);
              const lateralSwirl = arcEnvelope * 0.55;

              _v3A.lerpVectors(f.homePos, f.targetPoint, pullE);
              _v3A.x += Math.cos(orbitAngle) * lateralSwirl;
              _v3A.y += Math.sin(orbitAngle * 0.8 + f.phi0) * lateralSwirl * 0.65;
              _v3A.z += f.depthArc * arcEnvelope;

              f.mesh.position.copy(_v3A);
              f.mesh.rotation.set(
                f.spinAxis.x * flyU * f.spinSpeed,
                f.spinAxis.y * flyU * f.spinSpeed,
                f.spinAxis.z * flyU * f.spinSpeed * 0.8,
              );
              f.mesh.morphTargetInfluences![0] = Math.min(1, flyU * 1.45);

              // Shrink gracefully inside the forming crumpled core so zero fragments linger
              const shrink =
                flyU > 0.72
                  ? Math.max(0.01, 1 - easeInOutCubic((flyU - 0.72) / 0.28))
                  : 1;
              f.mesh.scale.setScalar(shrink);
              f.mat.opacity = flyU > 0.84 ? Math.max(0, 1 - (flyU - 0.84) / 0.16) : 1;
              f.mesh.visible = f.mat.opacity > 0.01;
            }
          }
        }

        // Compact 1-unit Crumpled Lavender Ball forms cleanly at t >= 2.85s
        if (t >= 2.85) {
          ballGroup.visible = true;
          const formU = easeOutCubic((t - 2.85) / 1.45);
          const settleU = t >= 4.25 ? (t - 4.25) / 0.9 : 0;
          const dropY = dampedDrop(settleU) * 0.34;

          currentBallY = 0.02 + dropY;
          ballGroup.position.set(0, currentBallY, 0);

          const s = 0.32 + formU * 0.68;
          ballGroup.scale.setScalar(s);

          const unfoldAmount = (1 - formU) * 0.45;
          coreMesh.morphTargetInfluences![0] = unfoldAmount;
          layerMesh.morphTargetInfluences![0] = unfoldAmount;
          deepMesh.morphTargetInfluences![0] = unfoldAmount;

          ballGroup.rotation.y = (1 - formU) * 1.4 + Math.min(t - 2.85, 2.2) * 0.14;
          ballGroup.rotation.x = Math.sin(formU * Math.PI) * 0.16;

          contactShadowMat.opacity = formU * 0.85;
          contactShadowPlane.scale.setScalar(0.75 + formU * 0.25);
        } else {
          ballGroup.visible = false;
          contactShadowMat.opacity = 0;
        }

        if (t >= 5.2 && !collapseDoneFired) {
          collapseDoneFired = true;
          callbacksRef.current.onCollapseComplete();
        }
      } else if (curMode === 'universe') {
        // ===================================================================
        // EXTREMELY MINIMAL FINAL ENVIRONMENT:
        // ONLY background + central crumpled lavender paper ball + Restore btn
        // ===================================================================
        if (bgLayerRef.current) bgLayerRef.current.style.opacity = '1';
        fragGroup.visible = false;

        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          smoothPointer.x * 0.24,
          3.2,
          dt,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          0.06 + smoothPointer.y * 0.18,
          3.2,
          dt,
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          REST_CAM_Z,
          4.0,
          dt,
        );
        camera.lookAt(0, 0, 0);

        ballGroup.visible = true;
        ballGroup.scale.setScalar(1);
        coreMesh.morphTargetInfluences![0] = 0;
        layerMesh.morphTargetInfluences![0] = 0;
        deepMesh.morphTargetInfluences![0] = 0;

        // Subtle floating & very slow rotation + gentle pointer response
        const floatY = 0.02 + Math.sin(totalTime * 0.85) * 0.032;
        currentBallY = THREE.MathUtils.damp(currentBallY, floatY, 3.0, dt);
        ballGroup.position.set(0, currentBallY, 0);
        ballGroup.rotation.y += dt * 0.11;
        ballGroup.rotation.x = THREE.MathUtils.damp(
          ballGroup.rotation.x,
          smoothPointer.y * 0.22,
          3.0,
          dt,
        );
        ballGroup.rotation.z = THREE.MathUtils.damp(
          ballGroup.rotation.z,
          -smoothPointer.x * 0.14,
          3.0,
          dt,
        );

        contactShadowMat.opacity = 0.88;
        contactShadowPlane.scale.setScalar(1.0 - Math.sin(totalTime * 0.85) * 0.04);
      } else if (curMode === 'restoring') {
        // ===================================================================
        // REVERSE PORTFOLIO RECONSTRUCTION (~3.85s)
        // Ball unfolds -> fragments separate -> fly back to DOM layout
        // ===================================================================
        const t = elapsedMode;
        const duration = 3.85;
        const revU = Math.min(1, t / duration);

        const bgAlpha = Math.max(0, 1 - easeInOutCubic((t - 2.05) / 1.65));
        if (bgLayerRef.current) {
          bgLayerRef.current.style.opacity = bgAlpha.toFixed(3);
        }

        // Camera glides smoothly back to capture plane
        const camBack = easeInOutCubic(Math.min(1, t / 3.3));
        camera.position.set(
          THREE.MathUtils.lerp(camera.position.x, 0, camBack),
          THREE.MathUtils.lerp(camera.position.y, 0.06, camBack),
          THREE.MathUtils.lerp(REST_CAM_Z, COLLAPSE_CAM_Z, camBack),
        );
        camera.lookAt(0, 0, 0);

        // Crumpled ball opens outward before handing off cleanly to fragments
        if (t < 1.35) {
          const openU = easeInOutCubic(t / 1.35);
          ballGroup.visible = true;
          ballGroup.position.set(0, 0.02 + openU * 0.18, 0);
          coreMesh.morphTargetInfluences![0] = openU * 0.92;
          layerMesh.morphTargetInfluences![0] = openU * 0.95;
          deepMesh.morphTargetInfluences![0] = openU * 0.9;
          ballGroup.scale.setScalar(Math.max(0.05, 1 - Math.pow(openU, 2.4) * 0.88));
          ballGroup.rotation.y += dt * 1.1;
          contactShadowMat.opacity = (1 - openU) * 0.88;
        } else {
          ballGroup.visible = false;
          contactShadowMat.opacity = 0;
        }

        // Fragments emerge from the unfolded core and travel cleanly back to home positions
        fragGroup.visible = true;
        for (let i = 0; i < fragRuntimes.length; i++) {
          const f = fragRuntimes[i];
          const localU = Math.max(0, Math.min(1, (t - 0.3 - f.delay * 0.55) / 2.95));
          const travelE = easeOutCubic(localU);
          const orbitAngle = f.theta0 + (1 - localU) * Math.PI * f.swirlTurns;
          const arcEnvelope = Math.sin(localU * Math.PI);
          const lateralSwirl = arcEnvelope * 0.48;

          _v3B.lerpVectors(f.targetPoint, f.homePos, travelE);
          _v3B.x += Math.cos(orbitAngle) * lateralSwirl;
          _v3B.y += Math.sin(orbitAngle * 0.8 + f.phi0) * lateralSwirl * 0.55;
          _v3B.z += f.depthArc * arcEnvelope;

          f.mesh.position.copy(_v3B);
          const spinFade = Math.pow(1 - travelE, 1.5);
          f.mesh.rotation.set(
            f.spinAxis.x * spinFade * f.spinSpeed,
            f.spinAxis.y * spinFade * f.spinSpeed,
            f.spinAxis.z * spinFade * f.spinSpeed * 0.8,
          );
          f.mesh.morphTargetInfluences![0] = 1 - travelE;
          const sc = 0.06 + travelE * 0.94;
          f.mesh.scale.setScalar(sc);
          f.mat.opacity =
            localU < 0.05
              ? localU / 0.05
              : revU > 0.86
                ? Math.max(0, 1 - (revU - 0.86) / 0.14)
                : 1;
          f.mesh.visible = f.mat.opacity > 0.01;
        }

        if (t >= duration && !restoreDoneFired) {
          restoreDoneFired = true;
          callbacksRef.current.onRestoreComplete();
        }
      }

      renderer.render(scene, camera);
      afterDraw(tick);
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);

      assembly.coreGeo.dispose();
      assembly.layerGeo.dispose();
      assembly.deepValleyGeo.dispose();
      assembly.creaseEdgeGeo.dispose();
      fragRuntimes.forEach((f) => {
        f.geo.dispose();
        f.mat.dispose();
      });
      contactShadowGeo.dispose();
      contactShadowMat.dispose();
      materials.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme, palette, snapshot]);

  const btnBg = palette.isDark
    ? 'rgba(16, 22, 68, 0.72)'
    : 'rgba(244, 236, 250, 0.78)';
  const btnBorder = palette.isDark
    ? 'rgba(132, 164, 255, 0.38)'
    : 'rgba(118, 81, 143, 0.34)';

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden select-none"
      role="region"
      aria-label="Crumpled Paper Universe"
    >
      {/* Clean Full-Screen Theme Background (No navigation, no headings, no cards) */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        style={{
          opacity: mode === 'collapsing' ? 0 : 1,
          backgroundColor: palette.bgHex,
          backgroundImage: palette.isDark
            ? `radial-gradient(circle at 50% 48%, ${palette.bgSecondaryHex} 0%, ${palette.bgHex} 74%)`
            : `radial-gradient(circle at 50% 48%, #F4ECFA 0%, ${palette.bgHex} 58%, ${palette.bgSecondaryHex} 100%)`,
        }}
        className="absolute inset-0 pointer-events-none transition-colors duration-500"
      />

      {/* WebGL Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {webglUnavailable && (
        <div
          style={{color: palette.ink}}
          className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm opacity-80"
        >
          WebGL is unavailable in this browser context.
        </div>
      )}

      {/* THE ONLY UI ELEMENT: Elegant Restore Button near Bottom Center */}
      {mode === 'universe' && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <button
            type="button"
            onClick={onRequestRestore}
            style={{
              backgroundColor: btnBg,
              color: palette.ink,
              border: `1px solid ${btnBorder}`,
              boxShadow: '0 8px 24px -8px rgba(0, 0, 0, 0.16)',
            }}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-[8px] text-[13px] font-medium tracking-[0.14em] uppercase cursor-pointer transition-all duration-250 hover:-translate-y-0.5 hover:opacity-100 opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span aria-hidden="true" className="text-[15px] leading-none">
              ↶
            </span>
            <span>RESTORE PORTFOLIO</span>
          </button>
        </div>
      )}
    </div>
  );
}
