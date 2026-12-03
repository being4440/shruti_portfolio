import {useEffect, useRef} from 'react';
import * as THREE from 'three';
import {PortfolioTheme} from '../context/ThemeContext';
import {CHAOS_THEME_SPECS, ChaosPhase} from '../data/chaosThemes';

interface ChaosWebGLStageProps {
  phase: ChaosPhase;
  theme: PortfolioTheme;
  reducedMotion: boolean;
}

interface ParticleAgent {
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
  baseScale: number;
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  phaseOffset: number;
  kind: 'shard' | 'accent';
}

interface EnergyRing {
  mesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  age: number;
  maxAge: number;
  maxScale: number;
  baseX: number;
  baseY: number;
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

function createOrigamiShardGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const vertices = new Float32Array([
    0, 0.24, 0.02,
    -0.19, -0.15, -0.02,
    0.2, -0.11, 0.03,
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

function createButterflySpriteGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  // Folded double-wing origami silhouette in 3D space
  const vertices = new Float32Array([
    // Left upper wing
    0, 0, 0,
    -0.26, 0.16, 0.08,
    -0.22, -0.06, 0.04,
    // Right upper wing
    0, 0, 0,
    0.22, -0.06, 0.04,
    0.26, 0.16, 0.08,
    // Left lower wing
    0, -0.02, 0,
    -0.17, -0.07, 0.03,
    -0.11, -0.22, 0.06,
    // Right lower wing
    0, -0.02, 0,
    0.11, -0.22, 0.06,
    0.17, -0.07, 0.03,
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Temporary non-blocking Three.js WebGL overlay rendered solely during Chaos Mode.
 * Uses InstancedMesh particles + interactive raycasted fragments + burst rings.
 * Completely disposes all GPU buffers on unmount after Phase 4 reconstruction.
 */
export function ChaosWebGLStage({
  phase,
  theme,
  reducedMotion,
}: ChaosWebGLStageProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<ChaosPhase>(phase);
  phaseRef.current = phase;
  const themeRef = useRef<PortfolioTheme>(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (reducedMotion || phase === 'idle') return;
    const mount = mountRef.current;
    if (!mount) return;

    const isSoftware = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftware,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const w = Math.max(window.innerWidth, 320);
    const h = Math.max(window.innerHeight, 320);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftware ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 60);
    camera.position.set(0, 0, 12);

    const halfH = Math.tan(THREE.MathUtils.degToRad(22)) * 12;
    const halfW = halfH * (w / h);

    // Subtle soft lighting for 3D faceted origami/crystal shards
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);
    const key = new THREE.DirectionalLight(0xffffff, 1.15);
    key.position.set(4, 6, 8);
    scene.add(key);

    const spec = CHAOS_THEME_SPECS[themeRef.current];
    const shardCount = isSoftware ? 42 : 76;
    const accentCount = isSoftware ? 22 : 40;

    // Select theme-distinctive geometries
    let shardGeo: THREE.BufferGeometry;
    let accentGeo: THREE.BufferGeometry;

    if (theme === 'midnight-ocean') {
      // Sharp crystalline diamond shards + thin electric light streaks
      shardGeo = new THREE.OctahedronGeometry(0.16, 0);
      accentGeo = new THREE.BoxGeometry(0.48, 0.035, 0.035);
    } else if (theme === 'minty-pop') {
      // Rounded discs/pills + playful triangles
      shardGeo = new THREE.CircleGeometry(0.15, 16);
      accentGeo = new THREE.CapsuleGeometry(0.065, 0.14, 4, 8);
    } else {
      // Lavender Dream Disorder: origami triangles + tiny 3D butterfly silhouettes
      shardGeo = createOrigamiShardGeometry();
      accentGeo = createButterflySpriteGeometry();
    }

    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: theme === 'midnight-ocean' ? 0.25 : 0.65,
      metalness: theme === 'midnight-ocean' ? 0.35 : 0.06,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      emissive: new THREE.Color(
        theme === 'midnight-ocean' ? 0x1940a8 : 0x000000,
      ),
      emissiveIntensity: theme === 'midnight-ocean' ? 0.45 : 0,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: theme === 'midnight-ocean' ? 0.18 : 0.55,
      metalness: theme === 'midnight-ocean' ? 0.2 : 0.05,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.94,
      emissive: new THREE.Color(
        theme === 'midnight-ocean' ? spec.streakHex : 0x000000,
      ),
      emissiveIntensity: theme === 'midnight-ocean' ? 0.72 : 0.08,
    });

    const shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    shardMesh.frustumCulled = false;
    shardMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    const accentMesh = new THREE.InstancedMesh(accentGeo, accentMat, accentCount);
    accentMesh.frustumCulled = false;
    accentMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    scene.add(shardMesh);
    scene.add(accentMesh);

    // Initialize particle agents distributed gently around viewport perimeter & center
    const agents: ParticleAgent[] = [];
    const colorScratch = new THREE.Color();

    for (let i = 0; i < shardCount + accentCount; i++) {
      const isAccent = i >= shardCount;
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.8 + Math.random() * Math.max(halfW, halfH) * 0.95;
      const x = (Math.random() * 2 - 1) * halfW * 0.92;
      const y = (Math.random() * 2 - 1) * halfH * 0.88;
      const z = (Math.random() - 0.5) * 3.5;

      agents.push({
        x,
        y,
        z,
        vx: Math.cos(angle) * (0.4 + Math.random() * 1.1),
        vy: Math.sin(angle) * (0.4 + Math.random() * 1.1),
        vz: (Math.random() - 0.5) * 0.6,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 2.4,
        vry: (Math.random() - 0.5) * 2.6,
        vrz: (Math.random() - 0.5) * 2.4,
        baseScale: isAccent
          ? theme === 'midnight-ocean'
            ? 0.85 + Math.random() * 0.8
            : 0.75 + Math.random() * 0.65
          : 0.65 + Math.random() * 0.95,
        orbitRadius: radius,
        orbitAngle: angle,
        orbitSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.9),
        phaseOffset: Math.random() * Math.PI * 2,
        kind: isAccent ? 'accent' : 'shard',
      });

      const hex = spec.paletteHex[i % spec.paletteHex.length];
      colorScratch.setHex(hex);
      if (!isAccent) {
        shardMesh.setColorAt(i, colorScratch);
      } else {
        accentMesh.setColorAt(i - shardCount, colorScratch);
      }
    }
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
    if (accentMesh.instanceColor) accentMesh.instanceColor.needsUpdate = true;

    // Interactive burst ring pool (for Midnight Ocean energy rings, Lavender aura rings, Minty bubble rings)
    const ringGeo = new THREE.RingGeometry(0.18, 0.23, 36);
    const rings: EnergyRing[] = [];
    const spawnBurst = (worldX: number, worldY: number, strong = false) => {
      // Impart radial impulse onto nearby agents
      for (let i = 0; i < agents.length; i++) {
        const a = agents[i];
        const dx = a.x - worldX;
        const dy = a.y - worldY;
        const dist = Math.hypot(dx, dy) + 0.001;
        if (dist < (strong ? 9 : 4.2)) {
          const force = ((strong ? 5.6 : 4.0) / (dist + 0.7)) * (0.8 + Math.random() * 0.5);
          a.vx += (dx / dist) * force;
          a.vy += (dy / dist) * force;
          a.vz += (Math.random() - 0.5) * 1.4;
        }
      }

      if (rings.length < 10) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: spec.ringHex,
          transparent: true,
          opacity: theme === 'midnight-ocean' ? 0.78 : 0.55,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(ringGeo, ringMat);
        mesh.position.set(worldX, worldY, 0.5);
        scene.add(mesh);
        rings.push({
          mesh,
          age: 0,
          maxAge: theme === 'minty-pop' ? 0.95 : 1.1,
          maxScale: strong ? 11 : 6.2,
          baseX: worldX,
          baseY: worldY,
        });
      }
    };

    // Pointer tracking + click raycasting for interactive chaos response
    const pointerNdc = new THREE.Vector2(99, 99);
    const pointerWorld = new THREE.Vector3(0, 0, 0);
    const raycaster = new THREE.Raycaster();
    let pointerActive = false;
    let hoveredInstance = false;

    const screenToWorld = (clientX: number, clientY: number) => {
      pointerNdc.x = (clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerNdc.y = -(clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
      pointerWorld.set(pointerNdc.x * halfW, pointerNdc.y * halfH, 0);
      pointerActive = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      screenToWorld(e.clientX, e.clientY);
      if (phaseRef.current === 'controlled' || phaseRef.current === 'peak') {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects([shardMesh, accentMesh], false);
        hoveredInstance = hits.length > 0;
      } else {
        hoveredInstance = false;
      }
    };

    const onPointerClick = (e: MouseEvent) => {
      if (phaseRef.current !== 'controlled' && phaseRef.current !== 'peak') return;
      screenToWorld(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects([shardMesh, accentMesh], false);
      if (hits.length > 0) {
        spawnBurst(hits[0].point.x, hits[0].point.y, false);
      } else {
        // Gentle ripple burst at pointer location when clicking mid-chaos
        spawnBurst(pointerWorld.x, pointerWorld.y, false);
      }
    };

    window.addEventListener('pointermove', onPointerMove, {passive: true});
    window.addEventListener('click', onPointerClick, {passive: true});

    // Pre-allocated scratch objects for zero-GC loop
    const dummy = new THREE.Object3D();
    let elapsed = 0;
    let opacityFactor = 0;
    let peakBursted = false;
    let lastTime = performance.now();
    let rafId = 0;
    let timeoutId = 0;
    let isDisposed = false;

    const onResize = () => {
      if (isDisposed) return;
      const nw = Math.max(window.innerWidth, 320);
      const nh = Math.max(window.innerHeight, 320);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    };
    window.addEventListener('resize', onResize, {passive: true});

    const stepAndRender = (dt: number) => {
      elapsed += dt;
      const curPhase = phaseRef.current;

      // Trigger celebratory burst on entering Peak Chaos
      if (curPhase === 'peak' && !peakBursted) {
        peakBursted = true;
        spawnBurst(0, 0.3, true);
        if (themeRef.current === 'midnight-ocean') {
          spawnBurst(-halfW * 0.35, -halfH * 0.15, false);
          spawnBurst(halfW * 0.35, halfH * 0.25, false);
        }
      }

      const targetOpacity =
        curPhase === 'instability'
          ? 0.48
          : curPhase === 'controlled'
            ? 0.88
            : curPhase === 'peak'
              ? 1.0
              : 0;

      const fadeRate = curPhase === 'reconstruction' ? 3.2 : 4.5;
      opacityFactor = THREE.MathUtils.lerp(
        opacityFactor,
        targetOpacity,
        1 - Math.exp(-fadeRate * dt),
      );
      shardMat.opacity = 0.9 * opacityFactor;
      accentMat.opacity = 0.94 * opacityFactor;

      const speedScalar =
        curPhase === 'instability'
          ? 0.55
          : curPhase === 'controlled'
            ? 1.0
            : curPhase === 'peak'
              ? 1.45
              : 0.45;
      const hoverDamp = hoveredInstance ? 0.45 : 1;

      for (let i = 0; i < agents.length; i++) {
        const a = agents[i];

        if (curPhase === 'reconstruction') {
          // Gently spiral/collapse back toward center or outer fade cleanly
          a.vx = THREE.MathUtils.lerp(a.vx, -a.x * 0.9, dt * 3.0);
          a.vy = THREE.MathUtils.lerp(a.vy, -a.y * 0.9, dt * 3.0);
        } else if (spec.motionStyle === 'orbital') {
          // Midnight Ocean: crisp orbital paths + light-streak velocity
          a.orbitAngle += a.orbitSpeed * speedScalar * hoverDamp * dt;
          const targetX = Math.cos(a.orbitAngle) * Math.min(a.orbitRadius, halfW * 0.9);
          const targetY =
            Math.sin(a.orbitAngle * 1.15 + a.phaseOffset) *
            Math.min(a.orbitRadius * 0.58, halfH * 0.85);
          a.vx += (targetX - a.x) * 1.6 * dt;
          a.vy += (targetY - a.y) * 1.6 * dt;
          a.vx *= Math.exp(-1.5 * dt);
          a.vy *= Math.exp(-1.5 * dt);
        } else if (spec.motionStyle === 'elastic') {
          // Minty Pop: buoyant spring bounce within viewport bounds
          const bounceY = Math.sin(elapsed * 2.8 + a.phaseOffset) * 1.4 * dt;
          a.vy += bounceY;
          if (Math.abs(a.x) > halfW * 0.92) a.vx *= -0.88;
          if (Math.abs(a.y) > halfH * 0.88) a.vy *= -0.88;
          a.vx *= Math.exp(-0.55 * dt);
          a.vy *= Math.exp(-0.55 * dt);
        } else {
          // Lavender: graceful curved wind-borne drift
          const swirlX = Math.cos(elapsed * 1.15 + a.phaseOffset) * 1.35;
          const swirlY = Math.sin(elapsed * 0.95 + a.phaseOffset * 1.3) * 1.1;
          a.vx = THREE.MathUtils.lerp(a.vx, swirlX, dt * 1.2);
          a.vy = THREE.MathUtils.lerp(a.vy, swirlY, dt * 1.2);
        }

        // Subtle pointer attraction in Phases 2-3
        if (pointerActive && (curPhase === 'controlled' || curPhase === 'peak')) {
          const pdx = pointerWorld.x - a.x;
          const pdy = pointerWorld.y - a.y;
          const pdist = Math.hypot(pdx, pdy) + 0.001;
          if (pdist < 4.5) {
            const pull = (1 - pdist / 4.5) * 3.2 * dt;
            a.vx += (pdx / pdist) * pull;
            a.vy += (pdy / pdist) * pull;
          }
        }

        a.x += a.vx * speedScalar * hoverDamp * dt;
        a.y += a.vy * speedScalar * hoverDamp * dt;
        a.z += a.vz * dt;
        if (Math.abs(a.z) > 2.8) a.vz *= -1;

        // Soft wrap on curved lavender drift so fragments remain graceful
        if (spec.motionStyle === 'curved' && curPhase !== 'reconstruction') {
          if (a.x > halfW + 1) a.x = -halfW - 0.8;
          if (a.x < -halfW - 1) a.x = halfW + 0.8;
          if (a.y > halfH + 1) a.y = -halfH - 0.8;
          if (a.y < -halfH - 1) a.y = halfH + 0.8;
        }

        a.rx += a.vrx * speedScalar * hoverDamp * dt;
        a.ry += a.vry * speedScalar * hoverDamp * dt;
        a.rz += a.vrz * speedScalar * hoverDamp * dt;

        dummy.position.set(a.x, a.y, a.z);
        if (a.kind === 'accent' && theme === 'midnight-ocean') {
          // Align electric cyan light streaks to velocity vector
          dummy.rotation.set(0, 0, Math.atan2(a.vy, a.vx));
        } else if (a.kind === 'accent' && theme === 'lavender') {
          // Gentle butterfly wing-tilt oscillation
          dummy.rotation.set(
            a.rx * 0.4,
            Math.sin(elapsed * 8 + a.phaseOffset) * 0.55,
            a.rz * 0.5,
          );
        } else {
          dummy.rotation.set(a.rx, a.ry, a.rz);
        }

        const scalePulse =
          curPhase === 'reconstruction'
            ? Math.max(0.01, opacityFactor)
            : a.baseScale * (0.75 + 0.35 * opacityFactor);
        dummy.scale.setScalar(scalePulse);
        dummy.updateMatrix();

        if (a.kind === 'shard') {
          shardMesh.setMatrixAt(i, dummy.matrix);
        } else {
          accentMesh.setMatrixAt(i - shardCount, dummy.matrix);
        }
      }

      shardMesh.instanceMatrix.needsUpdate = true;
      accentMesh.instanceMatrix.needsUpdate = true;

      // Update expanding energy/ripple rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.age += dt;
        const t = r.age / r.maxAge;
        if (t >= 1) {
          scene.remove(r.mesh);
          r.mesh.material.dispose();
          rings.splice(i, 1);
          continue;
        }
        const eased = 1 - Math.pow(1 - t, 3);
        r.mesh.scale.setScalar(1 + eased * r.maxScale);
        r.mesh.material.opacity = (1 - t) * 0.65 * opacityFactor;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (isDisposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      stepAndRender(dt);

      if (isSoftware) {
        timeoutId = window.setTimeout(tick, 50);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onPointerClick);
      window.removeEventListener('resize', onResize);

      for (const r of rings) {
        scene.remove(r.mesh);
        r.mesh.material.dispose();
      }
      ringGeo.dispose();
      shardGeo.dispose();
      accentGeo.dispose();
      shardMat.dispose();
      accentMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [theme, reducedMotion]);

  if (reducedMotion || phase === 'idle') return null;

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-[55] pointer-events-none select-none"
    />
  );
}
