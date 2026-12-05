import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createStudioLights(scene) {
  const hemi = new THREE.HemisphereLight(0xdff7f4, 0x1e2b2f, 1.35);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffffff, 1.75);
  key.position.set(2.5, 4.0, 3.2);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x62d8c9, 0.85);
  fill.position.set(-3.0, 1.5, -2.5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xa5f3fc, 0.55);
  rim.position.set(0.0, -2.5, 2.2);
  scene.add(rim);
}

function frameCameraToObject(camera, controls, object, padding = 1.45) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const fov = THREE.MathUtils.degToRad(camera.fov);
  const dist = (maxDim / (2 * Math.tan(fov / 2))) * padding;

  const dir = new THREE.Vector3(0.52, 0.42, 0.88).normalize();
  camera.position.copy(center).addScaledVector(dir, dist);
  camera.near = Math.max(maxDim * 0.01, 0.001);
  camera.far = Math.max(maxDim * 80, 10);
  camera.updateProjectionMatrix();

  controls.target.copy(center);
  controls.minDistance = maxDim * 0.65;
  controls.maxDistance = maxDim * 5.0;
  controls.update();

  return { initialPos: camera.position.clone(), initialTarget: center.clone() };
}

export async function mountCadViewer(container, options = {}) {
  if (!container || container.dataset.cadMounted === '1' || container.dataset.cadMounted === 'loading') {
    return null;
  }
  container.dataset.cadMounted = 'loading';

  const stage = container.querySelector('.auv-cad-stage');
  const host = container.querySelector('.auv-cad-canvas-host');
  const poster = container.querySelector('.auv-cad-poster');
  const statusEl = container.querySelector('.auv-cad-status');

  if (!stage || !host) return null;

  try {
    if (statusEl) statusEl.textContent = 'Loading 3D model…';

    const width = Math.max(host.clientWidth || stage.clientWidth, 260);
    const height = Math.max(host.clientHeight || stage.clientHeight, 220);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.001, 10);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !REDUCED_MOTION;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.autoRotate = false;

    createStudioLights(scene);

    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(options.modelSrc);
    const root = gltf.scene;
    scene.add(root);

    const meshState = new Map();
    const partConfigs = new Map((options.parts || []).map((p) => [p.meshName, p]));

    root.traverse((obj) => {
      if (!obj.isMesh) return;
      // Clone material per mesh so individual part highlighting doesn't affect other parts
      if (obj.material) {
        obj.material = obj.material.clone();
        obj.material.transparent = true;
        obj.material.opacity = 1;
      }
      const cfg = partConfigs.get(obj.name);
      const basePos = obj.position.clone();
      const offset = cfg && Array.isArray(cfg.explodeOffset)
        ? new THREE.Vector3(...cfg.explodeOffset)
        : new THREE.Vector3(0, 0, 0);
      meshState.set(obj.name, {
        obj,
        basePos,
        targetPos: basePos.clone(),
        explodePos: basePos.clone().add(offset)
      });
    });

    const framed = frameCameraToObject(camera, controls, root, options.padding || 1.48);

    host.innerHTML = '';
    host.appendChild(renderer.domElement);
    if (poster) poster.style.display = 'none';
    container.dataset.cadMounted = '1';
    if (statusEl) statusEl.textContent = 'Interactive 3D · Drag to rotate, scroll to zoom';

    let exploded = false;
    let selectedPart = null;

    const ro = new ResizeObserver(() => {
      const nw = host.clientWidth || stage.clientWidth;
      const nh = host.clientHeight || stage.clientHeight;
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    });
    ro.observe(stage);

    function applyHighlight() {
      meshState.forEach(({ obj }, name) => {
        if (!obj.material) return;
        const active = !selectedPart || selectedPart === name;
        obj.material.opacity = active ? 1.0 : 0.22;
        obj.material.depthWrite = active;
      });
    }

    function setExploded(nextExploded) {
      exploded = Boolean(nextExploded);
      meshState.forEach((st) => {
        st.targetPos.copy(exploded ? st.explodePos : st.basePos);
        if (REDUCED_MOTION) st.obj.position.copy(st.targetPos);
      });
    }

    function selectPart(name) {
      selectedPart = name || null;
      applyHighlight();
    }

    function resetView() {
      camera.position.copy(framed.initialPos);
      controls.target.copy(framed.initialTarget);
      controls.update();
    }

    let rafId = 0;
    let disposed = false;
    function tick() {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);
      if (!REDUCED_MOTION) {
        meshState.forEach((st) => {
          st.obj.position.lerp(st.targetPos, 0.14);
        });
      }
      controls.update();
      renderer.render(scene, camera);
    }
    tick();

    return {
      setExploded,
      selectPart,
      resetView,
      dispose() {
        disposed = true;
        cancelAnimationFrame(rafId);
        ro.disconnect();
        controls.dispose();
        renderer.dispose();
      }
    };
  } catch (err) {
    container.dataset.cadMounted = 'error';
    if (poster) poster.style.opacity = '1';
    if (statusEl) statusEl.textContent = 'Static CAD preview (WebGL unavailable)';
    console.warn('CAD viewer fallback to static preview:', err);
    return null;
  }
}
