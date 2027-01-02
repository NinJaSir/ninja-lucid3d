import { useEffect, useRef, useState } from 'react';
import { mountWorld } from './knotCinemaWorld';
import { initial } from './knotSpecs';
import type { Settings } from './knotTypes';
import KnotCinemaStudio from './KnotCinemaStudio';

export default function App() {
  const mount = useRef<HTMLDivElement>(null);
  const world = useRef<ReturnType<typeof mountWorld> | null>(null);
  const [settings, setSettings] = useState(() => ({
    ...initial, paused: matchMedia('(prefers-reduced-motion: reduce)').matches,
  }));
  const change = (patch: Partial<Settings>) => setSettings(prev => ({ ...prev, ...patch }));

  useEffect(() => {
    const scene = mountWorld(mount.current!, initial, change);
    world.current = scene;
    return () => {
      scene.dispose();
      world.current = null;
    };
  }, []);
  useEffect(() => world.current?.update(settings), [settings]);

  return (
    <main className="cinema-shell">
      <div ref={mount} className="cinema-viewport" />
      <KnotCinemaStudio state={settings} change={change} />
    </main>
  );
}
