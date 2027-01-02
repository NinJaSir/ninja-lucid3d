import * as THREE from 'three';

export function makeKnot() {
  const length = 256, sides = 64, tube = 0.34;
  const geometry = new THREE.TorusKnotGeometry(1.1, tube, length, sides);
  const { position, normal } = geometry.attributes;

  // Recover the tube centreline from each UV ring. Only nearby segments in
  // the outward hemisphere can occlude indirect light at a surface sample.
  const point = new THREE.Vector3(), n = new THREE.Vector3(), delta = new THREE.Vector3();
  const centers = Array.from({ length: length / 4 }, (_, k) => {
    const i = k * 4 * (sides + 1);
    return new THREE.Vector3().fromBufferAttribute(position, i)
      .addScaledVector(n.fromBufferAttribute(normal, i), -tube);
  });
  const values = new Uint8Array(length * sides);
  for (let u = 0; u < length; u++) {
    for (let v = 0; v < sides; v++) {
      const i = u * (sides + 1) + v;
      point.fromBufferAttribute(position, i);
      n.fromBufferAttribute(normal, i);
      let blocked = 0;
      for (const center of centers) {
        delta.subVectors(center, point);
        const d = delta.length();
        if (d < 1.6) blocked = Math.max(blocked, delta.dot(n) / d * (1 - d / 1.6));
      }
      values[v * length + u] = Math.round(255 * (1 - 0.9 * blocked));
    }
  }
  const aoMap = new THREE.DataTexture(values, length, sides, THREE.RedFormat);
  aoMap.wrapS = aoMap.wrapT = THREE.RepeatWrapping;
  aoMap.magFilter = aoMap.minFilter = THREE.LinearFilter;
  aoMap.offset.set(0.5 / length, 0.5 / sides);
  aoMap.needsUpdate = true;
  return { geometry, aoMap };
}
