import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Minimal WebGL2 + ACES Filmic starter canvas.
 * Replace this component with your generated `<Slug>CinemaStudio` exhibit.
 */
export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1220);

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      200,
    );
    camera.position.set(4.5, 2.8, 5.5);
    camera.lookAt(0, 0, 0);

    const key = new THREE.DirectionalLight(0xfff4e0, 2.8);
    key.position.set(6, 9, 5);
    scene.add(key);
    scene.add(new THREE.HemisphereLight(0x9ec5ff, 0x1e2430, 0.7));

    const geometry = new THREE.TorusKnotGeometry(1.1, 0.34, 160, 28);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xc9a04c,
      metalness: 0.85,
      roughness: 0.28,
      clearcoat: 0.25,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let rafId = 0;
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      mesh.rotation.y += 0.006;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <main className="cinema-shell">
      <div ref={mountRef} className="cinema-viewport" />
      <header className="cinema-banner">
        <span className="cinema-kicker">NINJA LUCID3D v4.4 STARTER</span>
        <h1>Ready for Your First-Principles 3D Explainer</h1>
        <p>Ask your coding agent to build an exhibit with ninja-lucid3d.</p>
      </header>
    </main>
  );
}
