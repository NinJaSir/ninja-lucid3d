# Blender-to-Three.js Articulated Hero GLB Hybrid Contract (v4.5.0)

**Default Rule: Prefer Pure Three.js whenever Three.js can build clean,
unmistakable geometry.** Pure Three.js delivers zero external toolchain
dependencies, 1–2 second cold loads, lean ~1,500–2,800 LOC, and instant
continuous parametric deformation.

Escalate `stack=auto` to **`hybrid`** (Blender articulated Draco GLB hero +
Three.js live physics shell) **ONLY** when Blender 5.2+/5.3+ is installed
locally AND the subject genuinely hits one of the **3 Hard Three.js Geometric
Ceilings** below — or when the user explicitly passes `stack=hybrid`.

---

## 1. Strict Decision Matrix: Pure Three.js (Default) vs Mandatory Blender Hybrid

| Stay **Pure Three.js** (~75–80% of subjects — Default) | Escalate to **Blender Hybrid** (Only when 1 of these 3 ceilings hits) |
|---|---|
| Regular, layered, symmetric, parametric, or formula-driven geometry: planar/extruded assemblies, radial/axial revolutions, layered micro-structures, optical/wave/field systems, fluid/atmospheric volumes, orbital bodies, and clean kinematic linkages | **Ceiling 1 — Free-Form Organic & Anatomical Sculpting**: asymmetric biological organs, branching vascular/neural tissue, skeletal articulations, or irregular cellular cross-sections where mathematical primitives look artificial |
| Subjects where continuous real-time mesh deformation, clipping planes, or live parametric sweeps drive the main physics | **Ceiling 2 — Boolean-Cut Cast/Molded Shells & Multi-Pipe Curved Cavities**: cast housings, multi-duct curved ports, compound twisted surfaces, or nested mating shells requiring crisp CAD wall-thickness booleans, fillets, and beveled flanges that Three.js lacks natively |
| Fast prototyping, tight offline bundles (`≤ 1 MiB`), or environments without local Blender | **Ceiling 3 — Sculpted Multi-Strata Geological Cutaways or Ornate Relief**: eroded landforms with subterranean hollow cavities, overhangs, stepped geological cross-sections, or carved architectural joinery |

- **Never ship a static GLB viewer alone** as an explainer: all causal physics,
  threshold transitions, equations, flow visualizations, and interactive
  controls MUST remain driven live by Three.js runtime code.
- **Never escalate simple systems to Blender** just because Blender happens to
  be installed: an extra Blender build step adds pivot-binding risk, asset
  download time, and iteration friction when Three.js already looks razor-sharp.

---

## 2. The 4 Non-Negotiable Hybrid Guardrails

1. **Articulated Joint Sub-Meshes & Spec Count Lock**:
   - Export every moving, removable, or inspectable assembly as a **separate
     named node** (`<Subsystem>_<Part>_<Index>`) with its Blender object origin
     placed at the exact physical hinge, slide, or rotation pivot and its local
     motion axis documented in `<slug>Specs.ts`.
   - Assert exact node presence and structural counts against `<slug>Specs.ts`
     at load/test time so geometry and physical specifications never drift apart.
2. **Lighting, Color Space & Shader Parity**:
   - Bake only static micro-surface detail, tangent normal maps, and subtle AO
     inside Blender. **Never bake hard directional shadows or dynamic glow.**
   - Apply the runtime scene's PMREM environment probe (`scene.environment`,
     generated with `sigma ≤ 0.04`) and ACES Filmic exposure uniformly across
     loaded GLB meshes and procedural world geometry so no lighting seam appears.
3. **Mandatory Draco Compression & Fast-Load Budget**:
   - **Always enable Draco mesh compression (`export_draco_mesh_compression_enable=True`)
     in Blender glTF export whenever the raw GLB exceeds `300 KiB`** (or
     Meshopt), with compact WebP/KTX2 textures when embedded.
   - Keep flagship real-time heroes within **`≤ 80,000 triangles`** and target
     **`≤ 1.0 MiB`** compressed (`validate_exhibit.py` v4.5.0 warns on any
     uncompressed `.glb > 800 KiB`, warns above `90,000 tris`, and rejects any
     `.glb > 3.0 MiB` as an error).
   - Bundle or serve local `DRACOLoader` WASM decoders (`public/draco/` or
     `three/examples/jsm/libs/draco/`) cleanly so offline and local builds never
     stall on external CDN failures.
4. **Clean Lifecycle & Fallback Parity**:
   - Traverse loaded GLB hierarchies on unmount to dispose every geometry,
     material, and texture cleanly.
   - Expose the exact same rig interface (`update(state, dt)`,
     `setSoloFlow()`, `getAnchorWorldPos(partId)`, `dispose()`) whether backed
     by procedural geometry or a loaded GLB.

---

## 3. Blender Build & Export Verification Checklist (Before Mounting in Three.js)

1. Build each moving or cutaway part as a **separate named Blender object**
   with its origin calibrated to its physical joint axis (e.g.,
   `Outer_Shell_Cutaway`, `Primary_Linkage_01`, `Actuator_Carriage_01`,
   `Inner_Core_Rotor`).
2. Apply true bevels/fillets, smooth shading with weighted normals, clean UVs,
   and Principled BSDF PBR materials (static micro-surface/normal/subtle AO
   only — no baked directional lighting or dynamic glow).
3. Export with **`export_draco_mesh_compression_enable=True`**, run headless
   Blender geometry QA (`qa_check`) and GLB re-import verification
   (`check_export`), confirming **0 errors**, triangle budget **`≤ 80,000 tris`**,
   and compressed GLB size **`≤ 1.0 MiB` target** (`< 3.0 MiB` hard ceiling),
   plus visual inspection of multi-angle QA renders saved outside the repo.
4. Load in Three.js via `GLTFLoader` + `DRACOLoader`, bind every named node
   into `HeroRigAdapter.joints`, enforce PMREM + ACES Filmic lighting parity,
   and drive ALL kinematics, cutaway transitions, streamlines/waves/fields, and
   raycast handles live at true 60 fps (`median ≤ 20 ms`, `P95 ≤ 33.4 ms`).

---

## 4. Minimal TypeScript Interface (`HeroRigAdapter`)

```ts
import * as THREE from 'three';

export interface HeroJointBinding {
  nodeName: string;
  axis: 'x' | 'y' | 'z';
  minRad: number;
  maxRad: number;
}

export interface HeroRigAdapter<TState> {
  root: THREE.Group;
  source: 'procedural' | 'glb';
  partAnchors: Record<string, THREE.Object3D>;
  joints: Record<string, THREE.Object3D>;
  update(state: TState, dt: number): void;
  dispose(): void;
}
```
