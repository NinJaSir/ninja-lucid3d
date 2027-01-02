import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { LIGHTS } from './knotSpecs';

export function makeEnvironment(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  const room = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  const probe = generator.fromScene(room, 0.025);
  scene.environment = probe.texture;
  scene.environmentIntensity = 0.66;
  scene.environmentRotation.set(0.52, 0.22, 0.25);
  generator.dispose();
  room.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.castShadow = true;
  const shadow = key.shadow;
  Object.assign(shadow.camera, { left: -2.1, right: 2.1, bottom: -2.1, top: 2.1, near: 1, far: 12 });
  shadow.camera.updateProjectionMatrix();
  shadow.normalBias = 0.008;
  shadow.bias = -0.00025;
  const rim = new THREE.DirectionalLight(0xc1deff, 2);
  rim.position.set(-3, 2, -4);
  scene.add(key, rim);

  return {
    scene,
    light(side: boolean) {
      const preset = side ? LIGHTS.side : LIGHTS.top;
      key.position.fromArray(preset.position);
      key.color.setHex(preset.color);
    },
    shadowSize(size: number) {
      if (shadow.mapSize.x === size) return;
      shadow.map?.dispose();
      shadow.map = null;
      shadow.mapSize.set(size, size);
    },
    dispose() {
      shadow.dispose();
      probe.dispose();
    },
  };
}
