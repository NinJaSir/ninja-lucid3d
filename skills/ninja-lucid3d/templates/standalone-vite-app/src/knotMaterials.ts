import * as THREE from 'three';

function surfaceMaps() {
  const size = 512;
  const height = new Float32Array(size * size);
  const random = THREE.MathUtils.seededRandom;
  random(45);
  // Tile smooth noise at three scales. Differences wrap across both UV seams.
  for (const cells of [16, 64, 256]) {
    const grid = Float32Array.from({ length: cells ** 2 }, () => random() * 2 - 1);
    const sample = (x: number, y: number) => grid[(y % cells) * cells + (x % cells)];
    for (let i = 0; i < height.length; i++) {
      const u = (i % size) * cells / size, v = Math.floor(i / size) * cells / size;
      const x = Math.floor(u), y = Math.floor(v);
      const row = (j: number) => THREE.MathUtils.lerp(sample(x, j), sample(x + 1, j), u - x);
      height[i] += THREE.MathUtils.lerp(row(y), row(y + 1), v - y) / 3;
    }
  }

  const normal = new Uint8Array(height.length * 4);
  const rough = new Uint8Array(height.length * 4);
  for (let i = 0; i < height.length; i++) {
    const dx = height[i] - height[i % size ? i - 1 : i + size - 1];
    const dy = height[i] - height[(i + height.length - size) % height.length];
    normal.set([128 + 80 * dx, 128 + 80 * dy, 255, 255], i * 4);
    rough.set([0, 220 + 33 * height[i], 0, 255], i * 4);
  }
  function tile(data: Uint8Array) {
    const map = new THREE.DataTexture(data, size, size);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(8, 1);
    map.generateMipmaps = true;
    map.magFilter = THREE.LinearFilter;
    map.minFilter = THREE.LinearMipmapLinearFilter;
    map.needsUpdate = true;
    return map;
  }
  return { normalMap: tile(normal), roughnessMap: tile(rough) };
}

export function makeMaterials(aoMap: THREE.DataTexture) {
  const color = 0xdba34e;
  const plastic = new THREE.MeshStandardMaterial({ color, metalness: 0 });
  const { roughnessMap, normalMap } = surfaceMaps();
  const pbr = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.94, clearcoat: 0.18, clearcoatRoughness: 0.24,
    roughnessMap, normalMap, normalScale: new THREE.Vector2(0.26, 0.26), aoMap,
  });
  return {
    plastic, pbr,
    setRoughness(value: number) {
      plastic.roughness = value;
      pbr.roughness = value * 255 / 220; // offset the green channel's mean
    },
    dispose() {
      normalMap.dispose();
      roughnessMap.dispose();
      aoMap.dispose();
      pbr.dispose();
      plastic.dispose();
    },
  };
}
