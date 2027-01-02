# PBR Materials & Procedural Shader Standards (Universal First-Principles)

Cross-domain WebGL2 / Three.js material physics rules designed to keep every
surface physically credible, alias-free, and responsive at 60 fps.

## 1. Periodic Procedural Surface Maps

- Start with **512×512** periodic maps. Use **1024×1024** only when projected
  coverage warrants it. Match values and derivatives across UV seams.
- Pack **roughness in Green (`G`)** and **metalness in Blue (`B`)** where
  convenient to minimize GPU texture memory.
- Set `anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy())` on
  textures viewed at grazing angles when the frame budget allows.
- Always expose a clean `dispose()` method freeing every procedural `CanvasTexture`,
  `DataTexture`, `RenderTarget`, and `Material`.

## 2. Anti-Moiré & Anti-Sparkle Laws (Mandatory)

1. **Avoid radial patterns on wrapped UVs**. Polar distance from a tile
   center can create diagonal seams or concentric rings. Use periodic noise
   for isotropic variation and align directional detail with the local frame.
2. **Prevent specular sparkle on fine edges**. Filter high-frequency normals
   and soften narrow lighting peaks until highlights stay stable in motion.
3. **UV row orientation**. Canvas rows run top-to-bottom. Verify directional
   gradients and seams on the rendered surface.

## 3. Universal Physical Material Classes

Choose optical properties from the actual medium at the observed scale.
Use a conducting response for exposed conductors and a dielectric response
for insulating interfaces. For transmissive paths, account for the incident
and transmitted media, absorption and thickness. Separate surface reflection
from scattering within the volume. Treat parameter ranges as illustrative
unless measurements justify them.

- For a bare conductor, start near unit metalness. A roughness of 0.22–0.34
  can produce a polished response. Broader highlights require higher roughness.
- For a dielectric, start at zero metalness. Use `MeshPhysicalMaterial` for
  transmission or a distinct clear layer. Preserve a narrow specular lobe
  (e.g. roughness 0.03–0.10) when the interface is optically smooth.
- For hydrated media, a softer base (0.35–0.65 roughness) and a restrained
  reflective layer can coexist. Verify this against the hydration state.
- For rough, diffuse composites, try 0.55–0.88 roughness. Resolve material
  transitions separately from normal perturbations within each region.

## 4. Surface Micro-Variation & Roughness Breakup

A single roughness value gives every point the same distribution of reflection
angles. Vary roughness over several spatial frequencies to change highlight
width, add subtle micro-normals to redirect reflections, and modulate albedo
gently only where composition varies. Check the result under moving light.
A useful **illustrative** starting range is 5–15% relative roughness variation
around the local mean. Calibrate against evidence, projected size and the
medium. Filter subpixel detail with mipmaps and keep the silhouette stable.

| Physical class | What should vary | Restraint |
|---|---|---|
| Conductors and engineered surfaces | Correlate micro-normal direction and roughness with surface formation. Distinguish a coating from its substrate. | Use anisotropy only for oriented structure. Keep the bulk optical response consistent. |
| Dielectrics and optical media | Use low-amplitude relief on diffuse interfaces. For clear media prioritize transmission, refraction, IOR and path thickness. | Preserve optical smoothness and visibility through layers. |
| Biological and organic media | Relate soft albedo transitions, relief and specular response to organization and hydration. | Preserve continuous boundaries and underlying structure. |
| Minerals, geological media and natural composites | Couple multi-scale grain and roughness to composition and orientation. | Keep fine contrast weaker than differences between meaningful layers. |

Do not cover an entire exhibit with untextured solid colors or simple gradients.
Never invent damage or contamination for detail. Pure optical transmission,
emissive indicators, field particles and external GLBs with authored PBR maps
need no extra texture pass. The validator's **Anti-Flat-Plastic** warning checks
for channel evidence across a module. Verify actual map use and exemptions
visually, especially in hybrid scenes.

## 5. Interface / Crevice / Contact AO

At adjacent interfaces, inner folds, overlapping layers and support contacts,
estimate the fraction of indirect light blocked by nearby geometry. Use a
linear `aoMap`, procedural cavity attenuation or a soft contact shadow with a
falloff matched to the gap. Keep exposed surfaces bright. Avoid painted black
outlines, double attenuation and baked directional shadows. When surfaces
separate, update or fade contact terms that no longer apply.

## 6. Universal Custom GLSL Shader Patterns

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
