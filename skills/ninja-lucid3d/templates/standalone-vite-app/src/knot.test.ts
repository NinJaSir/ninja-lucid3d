import { expect, it } from 'vitest';
import { qualityLadder } from './knotCinemaWorld';
import { makeKnot } from './knotGeometry';
import { makeMaterials } from './knotMaterials';

it('reduces DPR before shadows, then restores one tier after sustained headroom', () => {
  const quality = qualityLadder(2);
  function feed(frames: number, ms: number) {
    for (let i = 0; i < frames; i++) quality.sample(ms);
  }
  feed(119, 33);
  expect(quality.current.ratio).toBe(2);
  quality.reset();
  feed(120, 33);
  expect(quality.current.ratio).toBe(1.5);
  feed(120, 33);
  expect(quality.current).toEqual({ ratio: 1, shadow: 2048 });
  feed(120, 33);
  feed(479, 16.7);
  expect(quality.current).toEqual({ ratio: 1, shadow: 1024 });
  feed(1, 16.7);
  expect(quality.current).toEqual({ ratio: 1, shadow: 2048 });
});

it('reacts to sustained P95 spikes without upscaling a 1x display', () => {
  const quality = qualityLadder(1);
  for (let i = 0; i < 120; i++) quality.sample(i % 10 ? 16.7 : 40);
  expect(quality.current).toEqual({ ratio: 1, shadow: 1024 });
});

it('varies occlusion and microstructure without changing geometry or base color', () => {
  const { geometry, aoMap } = makeKnot();
  const mats = makeMaterials(aoMap);
  const { plastic, pbr } = mats;
  expect(pbr.color.equals(plastic.color)).toBe(true);
  expect(plastic.aoMap).toBeNull();
  expect(pbr.aoMap).toBe(aoMap);
  expect(new Set(aoMap.image.data as Uint8Array).size).toBeGreaterThan(20);
  for (const map of [pbr.normalMap, pbr.roughnessMap]) {
    expect(new Set(map!.image.data).size).toBeGreaterThan(20);
  }
  mats.setRoughness(0.55);
  expect(pbr.roughness * 220 / 255).toBeCloseTo(plastic.roughness);
  mats.dispose();
  geometry.dispose();
});
