import * as THREE from 'three';
import { makeEnvironment } from './knotEnvironment';
import { makeKnot } from './knotGeometry';
import { makeMaterials } from './knotMaterials';
import { VIEWS } from './knotSpecs';
import type { Settings } from './knotTypes';

export function qualityLadder(dpr: number) {
  const caps = [Math.min(dpr, 2), 1.5, 1].filter((cap, i, all) => !i || cap < all[0]);
  // No bloom pass in this close-up. Retain the same geometry at every level.
  const tiers = caps.map(ratio => ({ ratio, shadow: 2048 }));
  tiers.push({ ratio: caps[caps.length - 1], shadow: 1024 });
  let level = 0, slow = 0, fast = 0;
  const samples: number[] = [];
  return {
    get current() { return tiers[level]; },
    reset() { samples.length = slow = fast = 0; },
    sample(ms: number) {
      samples.push(ms);
      if (samples.length < 60) return false;
      samples.sort((a, b) => a - b);
      const median = samples[30], p95 = samples[57];
      samples.length = 0;
      slow = median > 20 || p95 > 33.4 ? slow + 1 : 0;
      fast = median < 18 && p95 < 25 ? fast + 1 : 0;
      if (slow >= 2 && level < tiers.length - 1) level++;
      else if (fast >= 8 && level > 0) level--;
      else return false;
      slow = fast = 0;
      return true;
    },
  };
}

declare global {
  interface Window {
    __CINEMA_DEBUG__?: {
      setState: (patch: Partial<Settings>) => void;
      getStats: () => object;
    };
  }
}

export function mountWorld(container: HTMLElement, settings: Settings, change: (patch: Partial<Settings>) => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  container.appendChild(canvas);

  const env = makeEnvironment(renderer);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
  const { geometry, aoMap } = makeKnot();
  const materials = makeMaterials(aoMap);
  const mesh = new THREE.Mesh<THREE.TorusKnotGeometry, THREE.MeshStandardMaterial>(geometry, materials.pbr);
  mesh.castShadow = mesh.receiveShadow = true;
  env.scene.add(mesh);

  const quality = qualityLadder(window.devicePixelRatio);
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setPixelRatio(quality.current.ratio);
    renderer.setSize(w, h);
    env.shadowSize(quality.current.shadow);
    camera.aspect = w / h;
    camera.zoom = Math.min(0.94, camera.aspect * 1.16, h / 720);
    camera.setViewOffset(w, h, 0, Math.min(36, 0.045 * h), w, h);
  }
  resize();
  window.addEventListener('resize', resize);

  function update(next: Settings) {
    if (settings.view !== next.view) mesh.rotation.set(0, 0, 0);
    settings = next;
    const view = VIEWS[next.view];
    camera.position.fromArray(view.pos).setLength(7.65);
    camera.lookAt(...view.target);
    env.light(next.sideLight);
    materials.setRoughness(next.roughness);
    mesh.material = next.plastic ? materials.plastic : materials.pbr;
  }
  update(settings);

  let drag: PointerEvent | undefined;
  function release(e?: PointerEvent) {
    if (!drag || (e && drag.pointerId !== e.pointerId)) return;
    if (canvas.hasPointerCapture(drag.pointerId)) canvas.releasePointerCapture(drag.pointerId);
    drag = undefined;
  }
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  canvas.addEventListener('pointerdown', e => {
    if (drag || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = e;
  }, options);
  canvas.addEventListener('pointermove', e => {
    if (!drag || drag.pointerId !== e.pointerId) return;
    mesh.rotation.y += (e.clientX - drag.clientX) * 0.008;
    mesh.rotation.x += (e.clientY - drag.clientY) * 0.008;
    drag = e;
  }, options);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    canvas.addEventListener(type, release, options);
  }
  window.addEventListener('blur', () => release(), options);

  let last = 0;
  document.addEventListener('visibilitychange', () => {
    release();
    last = 0;
    quality.reset();
  }, options);
  renderer.setAnimationLoop(now => {
    const dt = last ? now - last : 0;
    last = now;
    if (dt > 0 && quality.sample(dt)) resize();
    if (!settings.paused && !drag) mesh.rotation.y += 0.00036 * Math.min(dt, 100);
    renderer.render(env.scene, camera);
  });

  window.__CINEMA_DEBUG__ = {
    setState: change,
    getStats: () => ({
      ...settings, ...quality.current, rotation: mesh.rotation.toArray().slice(0, 3),
      calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
    }),
  };
  return {
    update,
    dispose() {
      delete window.__CINEMA_DEBUG__;
      renderer.setAnimationLoop(null);
      listeners.abort();
      window.removeEventListener('resize', resize);
      geometry.dispose();
      materials.dispose();
      env.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
