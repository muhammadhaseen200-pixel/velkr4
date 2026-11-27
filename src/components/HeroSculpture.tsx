import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _targetVec = new THREE.Vector3();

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

export function HeroSculpture() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.065);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    // Mandatory studio environment map for crisp metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x09090b, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.4);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcbd5e1, 2.1);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    const fillPoint = new THREE.PointLight(0xe4e4e7, 1.4, 18, 2);
    fillPoint.position.set(-3.5, 2.5, 4);
    scene.add(fillPoint);

    // Materials with contrasting roughness & metalness
    const brushedTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      metalness: 0.96,
      roughness: 0.18,
      anisotropy: 0.8,
      anisotropyRotation: Math.PI / 4,
      clearcoat: 0.35,
      clearcoatRoughness: 0.15,
    });

    const mirrorChromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4f5,
      metalness: 1.0,
      roughness: 0.06,
      clearcoat: 0.8,
      clearcoatRoughness: 0.05,
    });

    const obsidianAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x16161a,
      metalness: 0.85,
      roughness: 0.42,
    });

    const hairlineSilverMat = new THREE.MeshStandardMaterial({
      color: 0xa1a1aa,
      metalness: 0.9,
      roughness: 0.22,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });

    // Composite 8-part procedural metallic sculpture
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [
      brushedTitaniumMat,
      mirrorChromeMat,
      obsidianAnodizedMat,
      hairlineSilverMat,
    ];

    // 1. Central beveled architectural V-monolith prism
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, -1.55);
    bladeShape.lineTo(0.82, 1.25);
    bladeShape.lineTo(0.42, 1.25);
    bladeShape.lineTo(0, -0.25);
    bladeShape.lineTo(-0.42, 1.25);
    bladeShape.lineTo(-0.82, 1.25);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 4,
    });
    bladeGeo.center();
    geometriesToDispose.push(bladeGeo);

    const coreMonolith = new THREE.Mesh(bladeGeo, brushedTitaniumMat);
    sculptureGroup.add(coreMonolith);

    // 2. Inner obsidian diamond counter-weight crystal
    const innerDiamondGeo = new THREE.OctahedronGeometry(0.46, 0);
    geometriesToDispose.push(innerDiamondGeo);
    const innerDiamond = new THREE.Mesh(innerDiamondGeo, obsidianAnodizedMat);
    innerDiamond.position.set(0, 0.72, 0);
    innerDiamond.scale.set(0.85, 1.35, 0.85);
    sculptureGroup.add(innerDiamond);

    // 3. Precision mirror-chrome equatorial gimbal ring
    const outerRingGeo = new THREE.TorusGeometry(2.05, 0.032, 24, 128);
    geometriesToDispose.push(outerRingGeo);
    const outerRing = new THREE.Mesh(outerRingGeo, mirrorChromeMat);
    outerRing.rotation.set(Math.PI * 0.28, Math.PI * 0.15, 0);
    sculptureGroup.add(outerRing);

    // 4. Secondary brushed obsidian tilted orbital ring
    const midRingGeo = new THREE.TorusGeometry(1.68, 0.055, 20, 112);
    geometriesToDispose.push(midRingGeo);
    const midRing = new THREE.Mesh(midRingGeo, obsidianAnodizedMat);
    midRing.rotation.set(-Math.PI * 0.32, Math.PI * 0.22, 0.4);
    sculptureGroup.add(midRing);

    // 5. Fine anodized silver gimbal collar
    const innerRingGeo = new THREE.TorusGeometry(1.36, 0.018, 16, 96);
    geometriesToDispose.push(innerRingGeo);
    const innerRing = new THREE.Mesh(innerRingGeo, brushedTitaniumMat);
    innerRing.rotation.set(Math.PI * 0.48, -Math.PI * 0.1, 0);
    sculptureGroup.add(innerRing);

    // 6. Wireframe architectural lattice sphere around center
    const latticeGeo = new THREE.IcosahedronGeometry(2.42, 1);
    geometriesToDispose.push(latticeGeo);
    const latticeMesh = new THREE.Mesh(latticeGeo, hairlineSilverMat);
    sculptureGroup.add(latticeMesh);

    // 7 & 8. Orbital precision metallic satellites via InstancedMesh
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    geometriesToDispose.push(nodeGeo);
    const nodeCount = 24;
    const orbitalNodes = new THREE.InstancedMesh(nodeGeo, mirrorChromeMat, nodeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.05;
      dummy.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.35,
        Math.sin(angle) * radius * 0.85,
      );
      const s = i % 3 === 0 ? 1.25 : 0.72;
      dummy.scale.set(s, s, s);
      dummy.rotation.set(angle, angle * 0.5, 0);
      dummy.updateMatrix();
      orbitalNodes.setMatrixAt(i, dummy.matrix);
    }
    orbitalNodes.instanceMatrix.needsUpdate = true;
    orbitalNodes.computeBoundingSphere();
    sculptureGroup.add(orbitalNodes);

    // Position sculpture on desktop right / centered gracefully on mobile
    const updateSculptureAnchor = (w: number) => {
      if (w >= 1024) {
        sculptureGroup.position.set(1.55, 0.05, 0);
        sculptureGroup.scale.setScalar(1.0);
      } else if (w >= 640) {
        sculptureGroup.position.set(0.9, 0.15, -0.5);
        sculptureGroup.scale.setScalar(0.85);
      } else {
        sculptureGroup.position.set(0, 0.35, -1.2);
        sculptureGroup.scale.setScalar(0.76);
      }
    };
    updateSculptureAnchor(width);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPointerX = nx * 0.45;
      targetPointerY = ny * 0.32;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      updateSculptureAnchor(w);
    };

    window.addEventListener('resize', handleResize);

    // Render loop with Software-WebGL afterDraw pacing
    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (isDisposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      currentPointerX = THREE.MathUtils.damp(currentPointerX, targetPointerX, 4.5, delta);
      currentPointerY = THREE.MathUtils.damp(currentPointerY, targetPointerY, 4.5, delta);

      const motionScale = prefersReducedMotion ? 0 : 1;

      sculptureGroup.rotation.y = elapsed * 0.16 * motionScale + currentPointerX * 0.55;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.08 * motionScale - currentPointerY * 0.38;

      coreMonolith.rotation.y = Math.sin(elapsed * 0.4) * 0.18 * motionScale;
      innerDiamond.rotation.y = -elapsed * 0.55 * motionScale;
      outerRing.rotation.z = elapsed * 0.24 * motionScale;
      midRing.rotation.x = -Math.PI * 0.32 + elapsed * 0.18 * motionScale;
      innerRing.rotation.z = -elapsed * 0.34 * motionScale;
      orbitalNodes.rotation.y = elapsed * 0.22 * motionScale;
      latticeMesh.rotation.y = -elapsed * 0.08 * motionScale;

      _targetVec.set(
        currentPointerX * 0.2,
        0.15 + currentPointerY * 0.15,
        7.6,
      );
      camera.position.lerp(_targetVec, 1 - Math.exp(-3 * delta));
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return; // Single crisp frame when reduced motion is active
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
