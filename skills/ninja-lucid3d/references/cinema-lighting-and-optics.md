# Cinema Lighting, HDR Probes & WebGL2 Optics Pipeline (v4.5.0)

Universal real-time lighting and post-processing guidelines calibrated for crisp
material separation, restrained highlight control, and true **60 fps (`median ≤
20 ms`, `P95 ≤ 33.4 ms`)** WebGL2 playback.

## 1. Scene-Derived HDR PMREM Environment Probes

Never reuse one mismatched studio cubemap across wildly different lighting or
operating regimes (e.g., bright daylight vs dark night, sunlit exterior vs deep
submerged environment):
- Derive **at least 2 distinct, physically authentic lighting presets** (or
  continuous physics-locked sky/lighting transitions when illumination drives
  the mechanism) directly from the subject's native 360° world.
- Generate and cache procedural HDR `PMREMGenerator` environment maps per mood,
  balancing warm/cool directional key fills against grounded dark absorption so
  metallic and dielectric surfaces sculpt cleanly in 3D.
- **PMREM Sigma Hygiene (Zero Console Clipping Warnings)**: Keep
  `pmrem.fromScene(envScene, sigma)` at **`sigma ≤ 0.04`** (or omit `sigma` for
  Three.js's safe default `0.04`). Values above `0.04` clip Three.js's 20-sample
  GPU blur kernel and emit WebGL console warnings.
- Keep `HemisphereLight` intensity restrained (`0.12–0.32`) and calibrate
  `scene.environmentIntensity` per preset so real key shadows preserve rich
  depth and contrast instead of looking flat or washed out.

## 2. True Shadow & Grounding Discipline

- **Opaque occluders must cast shadows**. Use `castShadow = true` and admit
  light through actual openings or physically motivated sources.
- Use `2048×2048` `PCFSoftShadowMap` by default (dropping to `1024×1024` or
  throttled shadow updates if needed to lock `median ≤ 20 ms`, and escalating to
  `4096×4096` only when frame budget comfortably holds `P95 ≤ 25 ms`). Tighten
  the shadow camera frustum tightly around the focal assembly, and tune
  `normalBias` (~`0.012`) and `bias` (~`-0.0003`) to prevent shadow acne and
  peter-panning.
- Apply subtle contact AO wherever adjacent surfaces block indirect light.
- Match runtime `scene.environment` and ACES exposure uniformly across both
  procedural Three.js geometry and mounted Blender GLB meshes.

## 3. Optional Planar Reflections (Only When Physically Present)

When the subject's real environment includes a calm reflective plane (water,
polished optical surface, wet floor):
1. Skip the reflection render pass whenever the reflective plane is outside the
   camera frustum.
2. Mirror camera position, target, and `up` across the reflection plane and
   apply Lengyel oblique near-plane clipping so sub-plane geometry cannot bleed
   through.
3. Keep reflection target resolution lean (half-res or viewport-matched without
   redundant MSAA stacking) so active dragging stays comfortably at 60 fps.

## 4. Lightweight True-60fps Cinema Optics Post-Processing

Avoid heavy multi-pass post-processing stacks that silently drop playback to
30 fps on laptops or tablets. Keep the WebGL2 render pipeline lean:
1. Enable `ACESFilmicToneMapping` and `SRGBColorSpace` on `WebGLRenderer`,
   capping `devicePixelRatio` (`Math.min(window.devicePixelRatio, 2)` — or
   `1.5` when using MSAA HDR render targets).
2. When selective bloom or optical polish adds clarity (emissive hotspots,
   optical beams, electrical discharges), render into a `HalfFloatType` HDR
   `WebGLRenderTarget`, extract highlights above luma **`1.05–1.15`** into a
   1/4-resolution buffer with lightweight blur, and composite in one pass with:
   - Restrained tone-mapped highlight bloom (never washing out labels or nearby
     surface texture).
   - Gentle toe retention so dark matte materials preserve surface relief.
   - Subtle triangular dither (`±0.5/255`) to prevent 8-bit sky or gradient
     banding.
3. Never stack `4× MSAA` + `4096` shadows + full-res live planar mirror +
   full-res multi-pass bloom simultaneously if it pushes active-drag `median`
   above `20 ms` or `P95` above `33.4 ms`.

## 5. Highlight Discipline & Figure-Ground Separation

- **Restrained Local Light & Bloom Control**:
  - Keep selective bloom thresholds above diffuse white (`threshold ≥ 1.05`)
    with moderate strength so highlights glow without washing adjacent
    structures into flat clipped white.
  - Give localized emissive or point lights physically bounded `distance` and
    inverse-square falloff (`decay = 2`) so nearby geometry retains readable
    shading and surface relief.
  - Inspect `clippedWhitePct` in `capture_cinema.mjs` reports alongside visual
    review to ensure emissive accents never obscure key cutaway detail.
- **Figure-Ground Separation Law**:
  - Separate the focal cutaway cleanly from its 360° environment using
    **luminance contrast, color-temperature contrast, rim lighting, or
    atmospheric depth** — whether the authentic world is a dark interior,
    orbital vacuum, or a bright sunlit outdoor scene. Never let the primary
    subject blend at equal brightness and hue into a flat background surface.

## 6. Scale-Aware Atmospheric Depth & Fog Discipline

Use restrained `FogExp2` only for macroscopic paths through a scattering medium.
Choose density in inverse scene units from the intended far-distance transmission
(`T = exp(-(density × distance)²)`). Keep the teaching region near full contrast.
Check near, middle and distant layers at both zoom limits. Large distances in
vacuum do not justify fog. Leave microscopic, tabletop and close section views
clear by default. Model local absorption separately when it is the mechanism.

### Depth of Field (DoF) Guardrail

Disable depth-of-field blur by default during interaction. Keep labels,
separated layers and simultaneous comparisons sharp and save the extra passes.
Reserve optional focus effects for deliberate non-interactive shots.

## 7. Runtime Adaptive Quality Ladder

Use visible, active frame intervals measured on the running device. Ignore
startup and reset the window on visibility changes. For example, after two
consecutive 60-frame windows above 20 ms median **or** 33.4 ms P95, take
one available step, then measure again after settling.

1. Reduce the effective DPR cap incrementally, e.g. 2 → 1.5 → 1. Keep CSS size
   and input coordinates stable and resize dependent targets together.
2. Disable optional bloom while retaining meaningful emission and exposure.
3. Reduce shadow resolution one step, e.g. 2048 → 1024. Release stale targets.

Skip absent effects. Restore one level at a time in reverse after sustained
headroom, e.g. eight windows below 18 ms median and 25 ms P95. Use a cooldown
to avoid oscillation. Never change simulation time, core geometry, scientific
visibility, controls or labels. Report persistent overruns even at the floor.
