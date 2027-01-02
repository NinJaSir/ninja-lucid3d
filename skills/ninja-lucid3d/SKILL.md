---
name: ninja-lucid3d
description: >-
  Create photorealistic, cinema-grade, physically accurate interactive 3D
  cutaways, exploded views, and visual principle explainers (Three.js WebGL2
  first, with strict 3-case Blender Draco GLB hybrid escalation) for any
  physical system, machine, natural phenomenon, micro-structure, or living
  organism. Features a universal 8-parameter input contract, decoupled
  specialist 3D engineering fidelity, evidence-bound mechanism anchor
  compilation, prototype-first co-creation gates, physics-driven interactivity,
  and anti-reward-hacking WebGL2 verification (true-60fps dual-threshold gate,
  Draco GLB audit, overexposure & HUD clear-area hygiene).
version: 4.5.0
license: MIT
---

# Ninja Lucid3D (v4.5.0)

Build **photorealistic, scientifically rigorous, hands-on interactive 3D
explainers** for any physical system — turning a single everyday sentence into
a true 60 fps WebGL2 interactive instrument that passes both a domain
specialist's scrutiny and a first-time learner's 5-second comprehension test.

## Skill Input Parameters (Silent Defaults, Zero Extra Friction)

Only **`topic`** (a plain everyday sentence) is required. Every control
parameter below has a smart default and accepts either `key=value` syntax or
natural language — **never add an extra confirmation turn just to ask about
default parameters**.

### Core Parameters (6)
| Parameter | Values | Default | Extra Interaction? | Effect |
|---|---|---|---|---|
| **`topic`** *(required)* | Any natural-language description | — | 0–1 question at Gate ① only for material ambiguity | Compiles 3–5+ evidence-bound mechanism anchors |
| **`evidence`** | `yes` \| `no` | **`yes`** | **No (silent default)** | Shows (`yes`: toggle button visible, drawer collapsed on first screen so 3D viewport stays clear) or hides (`no`: button & drawer omitted) the frontend **Principles & Evidence** panel. Setting `no` hides ONLY the frontend panel — internal scientific accuracy, verified `SOURCES`, and `SIMPLIFIED` disclosures in `<slug>Specs.ts` remain mandatory |
| **`audience`** | `auto` \| `kids` \| `k12` \| `general` \| `expert` | `auto` | Gate ① asks 1 plain question only if `auto` has material ambiguity | Controls **ONLY** prose readability, analogy style, and primary-screen formula exposure — **NEVER downgrades 3D structural, anatomical, or kinematic fidelity** |
| **`stack`** | `auto` \| `threejs` \| `hybrid` | `auto` | **No** (never quiz laypeople on tech stacks) | **Three.js-First Default (~75–80% of topics)**: stays zero-dependency pure Three.js for regular, layered, symmetric, parametric, wave/field, fluid/atmospheric, orbital, or planar linkage geometry (and whenever Blender is absent). Escalates to **`hybrid`** (Blender Draco GLB `≤ 1 MiB` target + Three.js live physics shell) **ONLY** when Blender 5.2+/5.3+ is installed locally AND the subject hits one of the **3 Hard Three.js Geometric Ceilings** (free-form organic/anatomical sculpting, boolean-cut cast/molded cavities, or sculpted multi-strata terrain/relief) — or when `stack=hybrid` is explicitly requested |
| **`mode`** | `interactive` \| `auto` | `interactive` | Controls Gate ①/② pauses | `interactive`: 0–1 question pre-build + 2–3 plain deepening branches after working core; `auto`: 0 interruptions end-to-end |
| **`lang`** | `auto` \| `zh-CN` \| `en` | `auto` (matches prompt) | No | Controls 3D labels, HUD controls, causal steps, and evidence drawer language |

### Optional Advanced Parameters (2)
| Parameter | Values | Default | Effect |
|---|---|---|---|
| **`audio`** | `auto` \| `off` | `auto` | `auto` derives audio eligibility from physical acoustics: enables optional default-muted Web Audio ONLY when the phenomenon produces real audible mechanical/acoustic vibration (20 Hz–20 kHz in a physical medium) that directly aids causal understanding; marks physically silent systems `not-applicable`. `off` disables all audio modules |
| **`preset`** | `standalone` \| `embed` | `standalone` | `standalone`: full exhibit page; `embed`: compact card/iframe-friendly layout (pairs cleanly with `evidence=no`) |

---

## Core Philosophy (First-Principles, Domain-Agnostic)

> **Reward getting one complete scientific mechanism 100% right at true 60 fps
> with calm visual clarity; prefer Pure Three.js unless geometry genuinely
> demands Blender.**

1. **Specialist Structural Fidelity Decoupled from `audience`**:
   - **Never dumb down 3D geometry, anatomy, or mechanical linkages for `general` / `k12` audiences.** Any layperson asking how a complex system works deserves true multi-part geometry, authentic structural supports, and accurate kinematics explained in plain words — NEVER a simplified toy block.
   - `audience` controls **ONLY** copy simplicity, terminology layering, and primary-screen equation exposure (`kids / k12 / general / expert`).
   - Start with **3–5+ core mechanism anchors** (no arbitrary quotas; every specialist term proves impact via `Term → Physical Meaning → 3D/Causal Consequence → Test`) and classify EVERY number as `verified`, `derived`, `illustrative`, or `unknown`.
   - **Instancing & Modular Complexity**: Never drop an essential causal stage needed to answer the guiding question; use shared/instanced geometry for repeated structural elements so scenes stay clean, readable, and locked at 60 fps.
2. **Three.js-First, Strict 3-Case Blender Escalation (`stack=auto`)**:
   - **Three.js owns "moves right, loads fast & teaches clearly"; Blender owns ONLY "forms Three.js cannot sculpt cleanly".**
   - Default to **Pure Three.js** whenever procedural extrude/lathe/tube/instancing/shaders already produce razor-sharp geometry (zero external dependency, 1–2s cold load, continuous parametric deformation).
   - Escalate to **`hybrid`** ONLY when local Blender 5.2+/5.3+ exists AND the subject hits a hard Three.js ceiling: **(1) free-form organic/anatomical sculpting**, **(2) boolean-cut cast/molded shells & multi-pipe curved cavities**, or **(3) sculpted multi-strata geological/architectural relief** (see [references/optional-glb-mount-contract.md](./references/optional-glb-mount-contract.md)). Always enable **Draco compression** (`≤ 1.0 MiB` target, hard limit `3.0 MiB`), export articulated named sub-meshes with calibrated local pivots, and pass `qa_check` + `check_export`.
3. **Prototype-First Co-Creation Gates (Zero Burden on Laypeople)**:
   - Never dump technical decisions (3D stack, raycasters, shaders, raw specialist jargon) onto a layperson before showing anything. The Agent owns engineering and scientific rigor autonomously.
   - **Gate ① (Zero or One Question MAX)**: Ask at most 1 plain-language question ONLY if `mode=interactive` and audience or narrative angle has material ambiguity that would fundamentally change the build; otherwise start building directly.
   - **Gate ② (After Working Core Prototype)**: Once the core causal 3D model runs cleanly at 60 fps, offer 2–3 plain-language domain deepening branches focused on intriguing boundary conditions, failure modes, or next-layer mechanisms — or skip straight to handover when `mode=auto`.
   - **Gate ③ (Evidence-Backed Handover)**: Present rendered frames, real-input behavioral check results, active-drag median/P95 frame time, visual hygiene metrics, and explicit simplification disclosures.
4. **Physics-Driven Interactivity & Calm Editorial HUD Budget**:
   - Declare each capability (`direct3d`, `solo_flow`, `cutaway`, `challenge`, `audio`) as `required`, `optional`, or `not-applicable` with a first-principles physical or pedagogical reason — and ensure invariant quantities stay invariant when unrelated parameters move.
   - **First-Screen Clear Canvas Budget**: Leave **`≥ 62%`** of the viewport unobstructed (`≤ 3` primary HUD zones, central hero stage clear); tuck deep charts, challenges, and secondary controls behind 1-click toggles alongside `Principles & Evidence`. Keep projected 3D labels below drawers and hidden when intersecting HUD panels.
   - When direct 3D pointer manipulation is used, enforce complete pointer capture & recovery (`setPointerCapture`, `pointerup`, `pointercancel`, `lostpointercapture`, `blur`) and single-source-of-truth sync with accessible 2D controls.
5. **Quiet 360° Native World, Exposure Control & Anti-Reward-Hacking Verification**:
   - Derive the subject's authentic 360° physical world with crisp figure-ground contrast, restrained highlight bloom, and `PMREMGenerator.fromScene` `sigma ≤ 0.04`.
   - Match PBR micro-variation to the medium and viewing scale. Use contact AO where nearby surfaces occlude indirect light. Reserve atmospheric depth for long paths through scattering media. Keep interactive DoF off by default.
   - Use Adaptive Quality under sustained load. Reduce DPR, optional bloom and shadow resolution in order, preserving geometry, interaction and simulation.
   - Verify BOTH static integrity (`validate_exhibit.py` v4.5.0 — advisory Anti-Flat-Plastic warning for uniform PBR, comment/string-stripped checks, unique steps/URLs, GLB Draco/size/triangle binary header audit, PMREM sigma audit) AND live Chrome WebGL2 checks (`capture_cinema.mjs` v4.5.0 — `<canvas>` non-blank, **dual-threshold true-60fps gate `median ≤ 20 ms` + `P95 ≤ 33.4 ms`**, load-time audit, hard-clip exposure telemetry, HUD clear-area & label-overlap audit, and real Playwright user-input checks).

---

## 5-Stage Production Workflow

### Stage 1: Parameter Resolution, Mechanism Anchor Compilation & Gate ①
Read [references/expert-prompt-compiler.md](./references/expert-prompt-compiler.md)
and [references/pedagogy-and-cutaway-standard.md](./references/pedagogy-and-cutaway-standard.md):
1. Resolve the 8 Skill Input Parameters silently from defaults + prompt (never pause to ask about default parameters).
2. Identify the **one central guiding question**, canonical real-world specimen, and whether `stack=auto` stays Pure Three.js (default) or hits one of the 3 Hard Blender Ceilings.
3. Compile **3–5+ core mechanism anchors** (`Term → Meaning → Implementation → Test`), classify all quantitative parameters (`verified / derived / illustrative / unknown`), list 2–4 misconceptions to prevent, and decide the **Capability Matrix** (`required / optional / not-applicable`) from [references/interaction-and-sound-standard.md](./references/interaction-and-sound-standard.md).
4. **Gate ①**: Only pause to ask 1 plain question if `mode=interactive` AND audience/goal is genuinely ambiguous in a way that materially changes the build; otherwise proceed directly to Stage 2.

### Stage 2: Freeze the Verified Contract (`<slug>Types.ts` & `<slug>Specs.ts`)
Write strict TypeScript types, verified equations, invariants, causal steps, camera presets, capability declarations, verified sources with non-empty verbatim quotes, and honest simplifications BEFORE building 3D geometry or UI.

### Stage 3: Build the Modular WebGL2 Exhibit
Follow [references/procedural-modeling-taxonomy.md](./references/procedural-modeling-taxonomy.md),
[references/pbr-materials-and-shaders.md](./references/pbr-materials-and-shaders.md),
[references/cinema-lighting-and-optics.md](./references/cinema-lighting-and-optics.md),
[references/interaction-and-sound-standard.md](./references/interaction-and-sound-standard.md),
and (ONLY when `stack` resolves to `hybrid`) [references/optional-glb-mount-contract.md](./references/optional-glb-mount-contract.md).

Adapt directory paths to the host project (or start from [templates/standalone-vite-app](./templates/standalone-vite-app), which includes a zero-404 inline SVG favicon):
```text
<exhibit-dir>/
├── <slug>Types.ts         # Frozen strict TypeScript contracts & capability matrix
├── <slug>Specs.ts         # Anchors, equations, causal steps, cameras, sources, simplifications
├── <slug>Materials.ts     # Periodic PBR maps, HDR PMREM probes (sigma <= 0.04), GLSL shaders
├── <slug>Environment.ts   # Quiet, authentic 360° native physical world
├── <slug>Geometry.ts      # Solid cutaways, optional GLB hybrid binder, kinematics, flow lanes
├── <slug>Audio.ts         # Optional default-muted Web Audio (only when physically audible & meaningful)
├── <slug>CinemaWorld.ts   # WebGL2 HDR + ACES renderer, safe pointer capture, __CINEMA_DEBUG__
├── <Slug>CinemaStudio.tsx # Calm 3-zone HUD (>= 62% clear canvas) + collapsible evidence drawer
└── <slug>Cinema.css       # Restrained editorial HUD styling & safe label z-layering
```

### Stage 4: Anti-Reward-Hacking Static + Live Real-Input WebGL2 Gate
```bash
# 1. Static architecture, comment/string-stripped signals, GLB Draco & PMREM sigma check
python3 scripts/validate_exhibit.py <path-to-exhibit-dir>

# 2. Strict TypeScript & pure-physics invariant unit tests
npx tsc --noEmit && npx vitest run

# 3. Live Chrome WebGL2 capture + true-60fps dual-threshold gate + visual hygiene + real inputs
node scripts/capture_cinema.mjs \
  --url http://127.0.0.1:5173/<entry>.html \
  --shots /tmp/<slug>-shots.json \
  --interactions /tmp/<slug>-interactions.json \
  --out /tmp/<slug>-capture \
  --max-median 20.0 --max-p95 33.4 --fail-on-jank
```
Confirm **0 console/page errors**, **non-blank `<canvas>` WebGL2 pixels**, **≥ 15 active RAF samples with `median ≤ 20 ms` and `P95 ≤ 33.4 ms`** (eliminating 30 fps loopholes while respecting 60 Hz vsync quantization), **clean visual hygiene** (restrained exposure, `hudCoverage ≤ 38%`, `0` label-HUD overlaps), **every requested shot & real-input check passed**, and visually inspect every captured 1600×900 frame against [references/visual-critique-rubric.md](./references/visual-critique-rubric.md).

### Stage 5: Evidence-Backed Handover & Optional Gate ② Deepening
Present key rendered frames, real-input verification summary, measured median/P95 FPS, visual hygiene metrics, and explicit simplification disclosures. In `mode=interactive`, offer 2–3 plain-language specialist deepening branches the user can optionally explore next.

---

## Reference Guides (Read On Demand)

- [references/expert-prompt-compiler.md](./references/expert-prompt-compiler.md) — Decoupled fidelity law, Mechanism Anchor Compiler, instancing discipline, and Prototype-First Co-Creation Gates.
- [references/interaction-and-sound-standard.md](./references/interaction-and-sound-standard.md) — First-principles Capability Matrix, safe pointer capture/recovery lifecycle, invariant checks, tolerant challenges, and physical acoustics audio rules.
- [references/pedagogy-and-cutaway-standard.md](./references/pedagogy-and-cutaway-standard.md) — Inquiry-driven clarity, critical thresholds, unified flow grammar, first-screen HUD clear-area budget, and verified sourcing.
- [references/procedural-modeling-taxonomy.md](./references/procedural-modeling-taxonomy.md) — Universal Three.js procedural geometry & cutaway construction patterns.
- [references/pbr-materials-and-shaders.md](./references/pbr-materials-and-shaders.md) — Anti-moiré/anti-sparkle laws, universal material physics, and GLSL shader patterns.
- [references/cinema-lighting-and-optics.md](./references/cinema-lighting-and-optics.md) — Scene-derived HDR PMREM (`sigma ≤ 0.04`), shadow discipline, figure-ground contrast, highlight control, and true-60fps ACES optics.
- [references/optional-glb-mount-contract.md](./references/optional-glb-mount-contract.md) — Three.js-First vs 3-Case Blender Hybrid decision matrix, Draco compression law (`≤ 1 MiB` target), and articulated joint guardrails.
- [references/visual-critique-rubric.md](./references/visual-critique-rubric.md) — 4-axis visual, interaction & comprehension audit rubric.
