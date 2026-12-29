# PBR Materials & Procedural Shader Standards (Universal First-Principles)

Cross-domain WebGL2 / Three.js material physics rules designed to keep every
surface physically credible, alias-free, and responsive at 60 fps.

## 1. Periodic Procedural Surface Maps

- Generate **512×512** (general metals, dielectrics, organics, stone, wood) or
  **1024×1024** (large ground planes, terrain, broad structural surfaces)
  strictly **periodic tileable** canvas maps so UV wrap boundaries never seam.
- Pack **roughness in Green (`G`)** and **metalness in Blue (`B`)** where
  convenient to minimize GPU texture memory.
- Set `anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy())` on
  grazing-angle planes, brushed metals, and patterned substrates.
- Always expose a clean `dispose()` method freeing every procedural `CanvasTexture`,
  `DataTexture`, `RenderTarget`, and `Material`.

## 2. Anti-Moiré & Anti-Sparkle Laws (Mandatory)

1. **NEVER use polar `Math.hypot(u - 0.5, v - 0.5)` on cylindrical or tiled UVs**:
   - Polar radial formulas create 45° diagonal herringbone moiré on curved shells
     and bullseye rings on flat surfaces. Use axial `sin(v * tau * freq)` for
     turned machining grain, circumferential `sin(u * tau * freq)` for ribs or
     fluting, and multi-octave periodic noise for isotropic grain.
2. **Prevent White-Dot Specular Aliasing on Fine Fasteners & Micro-Edges**:
   - Thin bevels, rivets, and sub-millimeter rims catching sharp HDR highlights
     sparkle into aliased white pixels at 1600×900.
   - Keep small hardware roughness satin (`0.42–0.52`), structural casings around
     `0.34–0.44`, and soften narrow HDR environment light peaks so reflections
     roll off smoothly.
3. **UV Row Orientation**:
   - HTML5 2D canvas rows run top-to-bottom (`v = 1 - (y + 0.5) / n`). Verify
     directional gradients (thermal transitions, strata, wear bands) visually on
     rendered frames.

## 3. Universal Physical Material Classes

Derive PBR parameters from real optical behavior rather than flat toy colors:

- **Conductors & Machined Alloys** (`metalness: 0.85–0.96`):
  - Bare machined metals (`roughness: 0.22–0.34`), satin structural housings
    (`0.36–0.44`), dark anodized or oxidized hardware (`0.44–0.54`). Avoid
    chalky over-bright albedos (`> 0xd0d4da`) that blow out under ACES tone
    mapping.
- **Dielectrics, Glass & Thin-Film Interference** (`metalness: 0.0–0.15`):
  - Clear optical glass / quartz / translucent casings: `MeshPhysicalMaterial`
    with realistic `transmission` (`0.78–0.96`), physical `ior` (`1.33` water,
    `1.46` silica, `1.52` crown glass), low roughness (`0.03–0.10`), and
    `thickness`.
  - Thin-film or micro-patterned optical surfaces: use physical `iridescence`,
    `iridescenceIOR`, and `iridescenceThicknessRange` instead of fake flat neon.
- **Organic, Biological & Hydrated Tissues** (`metalness: 0.0`):
  - Satin to soft-matte base (`roughness: 0.35–0.65`) with subtle wet cuticle
    or mucosal `clearcoat` (`0.15–0.35`), gentle color variation across tissue
    layers, and restrained translucency where biologically authentic.
- **Minerals, Geological Strata, Wood & Matte Composites** (`metalness: 0.0–0.12`):
  - High roughness (`0.55–0.88`), multi-scale periodic bump/normal micro-grain,
    and distinct albedo/grain separation between adjacent strata or composite
    layers.

## 4. Universal Custom GLSL Shader Patterns

Use custom `ShaderMaterial` only where standard PBR cannot express the physics:
- **Planar Mirror / Fluid Surface**: Oblique-clipped reflection or Schlick
  Fresnel sky/environment reflection with gentle animated capillary ripples.
- **Fluid, Gas & Wave Transport**: Advected multi-octave noise, smooth
  streamline/wave-envelope attenuation, and clean soft boundary fade (never
  rigid stripes or hard clipping edges).
- **Thermal, Stress & Field Overlays**: Physically monotonic color ramps
  (blackbody emission for high temperature; distinct diverging palettes for
  opposing polarity or pressure) respecting `depthTest: true` on internal
  cutaway overlays so distant indicators never punch through solid walls.
- **Volumetric Beams & Atmospheric Scattering**: Use `THREE.FrontSide` with
  cubic Fresnel edge feathering and restrained opacity (`0.08–0.22`) so beams
  never wash out mid-tones.
