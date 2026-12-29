# Universal Procedural 3D Geometry & Cutaway Taxonomy (Three.js / WebGL2)

Photorealistic 3D explainers cannot rely on bare primitive cylinders and boxes.
Use the universal geometric construction patterns below to match real
manufacturing or anatomical topology while keeping real-time budgets lean
(**60 fps / active-drag `P95 ≤ 33.4 ms`** via `InstancedMesh`, merged static
buffers, and restrained segment counts — never accidentally instantiate
hundreds of thousands of wasted triangles on a single decorative sub-part).

> When local Blender 5.2+/5.3+ is available and the subject requires sculpted
> free-form organic anatomy or beveled multi-linkage housings with curved mating
> coves, pair these Three.js runtime patterns with an articulated Blender GLB
> per [optional-glb-mount-contract.md](./optional-glb-mount-contract.md).

---

## 1. Solid Double-Walled Cutaways (Universal Law)

Paper-thin single-sided shells immediately look like cheap CG. Every cut
casing, housing, chamber, vessel, or enclosure MUST have **real wall thickness**:
- Build `outerShell` + `innerShell` (offset inward by physical wall thickness
  `t`, reversed winding) + **solid radial/planar cut-edge endcaps** sealing the
  gap between outer and inner surfaces.
- Use **stepped multi-layer cutaway depths** for nested shells: open the
  outermost housing widest, intermediate shroud medium, and innermost core
  narrowest so every concentric layer reads cleanly like geological strata.
- For planar or laminated multi-layer stacks, use **stair-step corner or
  section cutaways**: peel back upper layers further than lower layers so every
  stratum's thickness and vertical inter-layer connections remain legible.

---

## 2. Universal Geometric Topology Families

### A. Lofted Profiles & Rotational / Streamlined Bodies
- Construct custom lofted `BufferGeometry` across multiple spanwise or axial
  stations varying cross-section profile, camber, thickness ratio, and twist
  angle smoothly with continuous vertex normals.
- Use `InstancedMesh` for repeating radial blades, ribs, fasteners, or structural
  frames so dozens of crisp parts render in 1 draw call.
- Anchor curved housings cleanly with matching concave/convex clearances when
  moving control surfaces or covers nest into a primary body.

### B. Articulated Linkages, Pivots & Routed Conduits
- **Exact Kinematic Articulation**: Nest transformation groups strictly along
  real physical hinge, slide, or rotation axes; verify boundary poses
  (`t = 0, 0.5, 1.0`) numerically in unit tests so mating parts stay seated and
  never float or clip through solid supports.
- **Machined Flanges & Fasteners**: Pair structural joints with raised collars
  and instanced fasteners using satin roughness (`0.42–0.50`) so small edges do
  not spark into aliased white dots under HDR lighting.
- **Flexible & Rigid Routing**: Build `TubeGeometry` along 3D `CatmullRomCurve3`
  paths anchored directly into real manifold fittings, bosses, or ports (never
  terminating blindly inside flat geometry).

### C. Multi-Layer Planar & Micro/Nanoscale Stacks
- Represent laminated, layered, or micro-fabricated architectures as genuine
  physical 3D strata (never flat painted decals): alternating functional layers,
  vertical inter-layer interconnects/channels placed strictly at valid `(x, z)`
  junctions, translucent dielectric volumes (`transmission` + `ior`) where light
  or internal structures must remain visible, and crisp beveled outer edges.
- Keep separate transport pathways geometrically distinct so particles, ions,
  carriers, or waves follow physically valid paths (never short-circuiting
  across insulating barriers).

### D. Organic, Biological & Free-Form Chambers
- Use multi-ring spline lofting with smooth vertex normals and subtle organic
  surface relief for biological vessels, cavities, membranes, and curved ducts.
- Connect flexible membranes, valves, filaments, or cellular structures to real
  anchoring walls or basal supports, scaling cross-section magnification
  honestly when bridging macro anatomy to cellular detail.

---

## 3. Universal Explode & Scale-Bridge Patterns

Choose the disassembly pattern that matches the physical assembly axis:
1. **Axial + Radial Explode** (Rotating, coaxial, or tubular assemblies):
   separate concentric modules along the primary axis with secondary radial
   offsets for external shrouds or conduits.
2. **Vertical Strata Explode** (Planar, layered, or boxed structures): lift
   stacked layers cleanly along the normal axis with subtle hairline alignment
   guides connecting mating joints.
3. **Macro-to-Micro Scale Bridge** (When a mechanism spans multiple orders of
   magnitude): mount the macro structure for spatial context AND link a
   dedicated magnified cross-section view (via camera/step transition or clear
   optical inset) with an explicit magnification disclosure in `SIMPLIFIED`.
