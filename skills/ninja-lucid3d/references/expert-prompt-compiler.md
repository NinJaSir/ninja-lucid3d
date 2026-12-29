# Mechanism Anchor Compiler, Decoupled Fidelity & Co-Creation Protocol

Ordinary users describe what they want in plain everyday words. They rarely
know specialist terminology — yet real domain anatomy, mechanical linkages, and
governing laws are what pull an LLM out of shallow clip-art clichés into
authentic scientific precision.

At the same time, forcing arbitrary terminology quotas (*"list 15 terms and 3
thresholds"*) causes LLMs to pad fluff, hallucinate fake constants, and starve
3D craftsmanship. **Compile only evidence-bound mechanism anchors that directly
change geometry, physics, or comprehension.**

---

## 1. Mechanism Anchor Compilation (Zero Arbitrary Quotas)

Before designing geometry or UI, expand **ONLY** specialist concepts that
materially change at least one of these three things:
1. **Visible 3D geometry, internal topology, or mechanical articulation** (nested
   shells, functional linkages, anatomical layers, dielectric barriers, flow
   conduits).
2. **Causal behavior or measurable physical predictions** (how changing an
   input quantitatively or qualitatively alters forces, fluxes, thresholds, or
   wave propagation).
3. **A specific misconception the learner must avoid** (common textbook
   fallacies, conflated variables, or false mental models).

Start with **3–5+ core mechanism anchors** scaled to the genuine complexity of
the mechanism (never pad to hit a quota, and never omit an essential load-bearing
or causal subsystem). Every anchor MUST complete this 4-column contract:

| Anchor Term | Physical Meaning (Plain) | 3D / Causal Implementation Consequence | Independent Verification Test |
|---|---|---|---|
| `<Specialist Concept>` | `<1-sentence plain explanation>` | `<Exact 3D part, cutaway, or causal response it changes>` | `<Unit test or observable check proving it works>` |

**Strict Anti-Hallucination Rules**:
- **Never invent a numerical threshold just to satisfy a quota.** Some subjects
  have crisp physical transitions (critical angles, phase changes, onset
  thresholds); others are smooth and continuous without a single universal magic
  number — model continuous behavior honestly when true.
- **Classify EVERY quantitative value explicitly** in `<slug>Specs.ts`:
  - `verified`: sourced from real literature/datasheet (include live URL +
    non-empty verbatim quote).
  - `derived`: calculated from a verified physical formula (state the formula).
  - `illustrative`: pedagogically scaled or representative value for visual
    clarity (must be labeled `"示意 / illustrative"` in UI and `SIMPLIFIED`).
  - `unknown`: parameter depends on unstated specimen/conditions; model
    qualitative behavior honestly and disclose the limitation.
- **Prune unused jargon**: Any specialist term that does NOT change geometry,
  causal animation, or an interactive check stays OUT of the code and
  first-screen UI.

---

## 2. Structural Fidelity Decoupled from `audience` & `evidence` Switch

**Critical Engineering Law — Never Downgrade 3D Fidelity for Plain Audiences:**
- **Structural, Anatomical & Kinematic Fidelity** (real linkages, multi-stage
  mechanisms, true curved mating housings, realistic organic/anatomical
  hierarchy, accurate cutaway thickness, and conservation laws) **ALWAYS
  defaults to Specialist Engineering Grade**, even when `audience=general`,
  `k12`, or `kids`!
- **`audience` controls ONLY the communication surface**:
  - `kids` / `k12` / `general`: Plain, intuitive headlines, everyday analogies,
    uncluttered primary HUD, specialist formulas tucked cleanly inside the
    collapsible Principles & Evidence drawer.
  - `expert`: Primary-screen governing equations, dimensionless coefficients,
    engineering polar/response charts, and specialist nomenclature exposed
    upfront.
- **Three.js-First, Strict 3-Case `stack=auto` Escalation**:
  - Default to **zero-dependency Pure Three.js** (~75–80% of subjects:
    parametric, layered, symmetric, optical, electrical, semiconductor, wave,
    field, weather, orbital, or planar linkage systems — and whenever Blender is
    absent).
  - Escalate `stack=auto` to **`hybrid`** (Blender articulated Draco GLB hero
    `≤ 1 MiB` target + Three.js live physics shell per
    [optional-glb-mount-contract.md](./optional-glb-mount-contract.md)) **ONLY**
    when Blender 5.2+/5.3+ is installed locally AND the subject hits one of the
    3 Hard Three.js Ceilings (free-form organic/anatomical sculpting,
    boolean-cut cast/molded cavities, or sculpted multi-strata terrain/relief)
    — with **zero technical interrogation of the user**.
- **Instancing & Modular Complexity Discipline**:
  - Preserve every causal stage needed to answer the user's guiding question.
  - Whenever a system contains repeated identical or symmetric elements, use
    **shared/instanced geometry** (or a clean focal cutaway paired with
    lightweight companion units) rather than duplicating high-poly meshes or
    boilerplate code, keeping draw calls lean and interaction locked at 60 fps.
- **Pure-Physics Test Hygiene**:
  - Keep `*.test.ts` focused on pure physics, kinematics, invariants, and state
    transitions without untyped Node-only filesystem imports so strict
    `npx tsc --noEmit` passes cleanly in any web-targeted TypeScript config.
- **Internal Layer (`<slug>Specs.ts`, Geometry, Shaders, Unit Tests)**:
  ALWAYS driven by the verified Mechanism Anchor table, `SOURCES`, and
  `SIMPLIFIED` disclosures so proportions, directions, and conservation laws
  withstand specialist review — **even when `evidence=no`!**
- **External Layer (User-Facing HUD & `evidence=yes|no` Silent Default)**:
  - When `evidence=yes` (silent default — zero extra turn to confirm), render
    the Principles & Evidence toggle button visible with the drawer **collapsed
    by default** so the 3D viewport stays unobstructed; clicking reveals
    specialist terms, governing equations, `verified / derived / illustrative /
    unknown` classifications, verified source quotes, and `SIMPLIFIED`
    disclosures.
  - When `evidence=no` (explicit flag or user asks to hide principles/sources),
    **omit/hide the frontend drawer and toggle button** for a clean stage
    (optionally honoring `?evidence=yes|no` URL overrides) while keeping
    internal physics & `<slug>Specs.ts` citations 100% intact.

---

## 3. Prototype-First Co-Creation Gates (Respecting User Attention)

Never force a layperson to fill out a technical form (choosing 3D engines,
raycasters, shaders, or raw specialist terminology) before seeing anything.

### Decision Ownership Table
| Decision | Owner |
|---|---|
| Audience level, explicit teaching goal, or genuinely ambiguous angle | **User** — ask ONLY if `mode=interactive` and ambiguity materially changes the build |
| `evidence` (`yes` default / `no` to hide UI drawer), `audio`, `preset`, `lang` | **Silent Default** — apply defaults silently with 0 extra turns unless user explicitly overrides |
| Tech stack (`stack=auto` Pure Three.js vs Hybrid GLB), rendering pipeline, pointer mechanics | **Agent** — decide autonomously from geometry topology & local toolchain; never quiz laypeople before coding |
| Specialist terminology, physical laws, verified sources, misconception bans | **Agent** — research and guarantee accuracy |
| Optional deep edge branches beyond the core mechanism | **User (at Gate ②)** — offered in plain language AFTER the working core exists |

### The 3 Clean Gates
- **Gate ① (Before Coding — 0 or 1 Question MAX)**:
  - Only pause if `mode=interactive` AND a single missing user preference would
    materially change the deliverable (e.g., elementary intuition vs
    graduate-level derivation, or two completely different interpretations of an
    ambiguous prompt).
  - If the user's single sentence is clear enough, proceed directly to building
    the working core!
- **Gate ② (After Working Core Prototype — Optional Deepening)**:
  - Once the core interactive 3D mechanism runs cleanly at 60 fps, offer **2–3
    plain-language specialist branches** (boundary conditions, failure modes, or
    deeper coupled mechanisms — explain the intriguing phenomenon first without
    a jargon wall!) so the user can choose whether to deepen it.
  - When `mode=auto`, select the 1–2 highest-value boundary regimes
    automatically and build them cleanly without cluttering the first screen.
- **Gate ③ (Evidence-Backed Handover)**:
  - Present real captured frames, real user-input test outcomes, active-drag P95
    frame time, and explicit simplification disclosures. Never push unnecessary
    upsells if the exhibit already satisfies the user's goal.

---

## 4. The 6 Generative Axes (Unified Single-Pass Build Compilation)

Once Gate ① is resolved, compile the approved Mechanism Anchors across all 6
axes before writing `<slug>Types.ts`:
- **Axis A — Native 360° World**: Authentic physical setting derived strictly
  from where the phenomenon occurs in reality (enclosed facility, open natural
  landscape, fluid/submerged medium, subterranean strata, orbital vacuum, or
  macro/micro biological environment). Zero unmotivated studio boxes.
- **Axis B — Physical Structure & Solid Cutaways**: Real wall thickness,
  calibrated local pivots, nested mating clearances, scale bridges, and zero
  floating parts.
- **Axis C — Physical Optics & Matter**: Conductor vs dielectric behavior,
  thin-film interference, refraction/IOR, subsurface sheen, and anti-moiré /
  anti-sparkle laws.
- **Axis D — Causal Steps, Laws & Invariants**: Verify BOTH what changes AND
  what MUST remain invariant when a parameter moves.
- **Axis E — Domain Anti-Cliché & Misconception Ban List**: Explicit visual and
  scientific bans verified in unit tests and rendered screenshots.
- **Axis F — Boundary Regimes & Physics-Driven Capability Matrix**: Declare
  `required / optional / not-applicable` for every interaction and audio feature
  strictly from physical first principles.
