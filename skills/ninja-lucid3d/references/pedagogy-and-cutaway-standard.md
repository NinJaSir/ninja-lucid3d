# Pedagogy, Comprehension Clarity & Cutaway Standard

Photorealistic 3D rendering fails as an explainer if a first-time viewer still
leaves confused. These five universal clarity laws turn any 3D cutaway into a
clear, testable learning instrument regardless of scientific discipline.

---

## 1. Inquiry-Driven Framing (One Central Question)

Anchor the entire exhibit around **one crisp, curiosity-sparking question**
that a first-time viewer can answer in their own words after 60 seconds of
exploration — focusing on *why* a counter-intuitive transition happens, *how*
an input causes an output, or *what* breaks at a physical limit.

Every camera preset, step caption, and live readout must directly serve that
single guiding question.

## 2. Critical Thresholds & Misconception Design

Real comprehension happens at **boundaries and counter-intuitive transitions**,
not just nominal steady-state operation:
- **Expose opposing regimes & critical boundaries** whenever the governing
  physics has them:
  - Equilibrium / balance states where two opposing processes cancel in net
    external flux while continuing internally.
  - Reversal, saturation, instability, or phase-change thresholds where system
    behavior changes direction or slope.
  - Counter-intuitive intermediate regimes where a naive intuition predicts the
    wrong sign or direction.
- **Physical Lockstep**: Keep the visual environment and physical state
  strictly synchronized whenever an environmental variable drives the mechanism
  (illumination, fluid speed, ambient pressure, temperature). Never allow
  physically contradictory combinations unless explicitly designed as a
  controlled-variable experiment.

## 3. Unified Visual Grammar for Invisible Flows (Zero Confetti!)

Whenever visualizing invisible entities (particles, fluids, waves, charges,
heat, forces, or fields):
1. **One Physical Quantity = One Fixed Color + One Unique 3D Silhouette**
   shared consistently across 3D tokens, legend chips, and equations.
2. **2–4 Representative Tokens Per Lane** — NEVER chaotic swarms of unlabeled
   dots! Separate opposing or parallel lanes cleanly in 3D space so trajectories
   never tangle.
3. **Clear Active-Lane Labels**: Project concise, non-overlapping tags onto
   active pathways; automatically hide external net-flux indicators whenever
   net external flux is zero (e.g., at exact equilibrium).
4. **Click-to-Solo-Track**: Let the user click any flow class in a compact
   legend (or directly in 3D) to dim unrelated flows (~15%) and trace ONE
   quantity from source to destination with a regime-accurate 1-sentence
   explanation.

## 4. Progressive Disclosure UI, First-Screen HUD Budget & Freeze/Pause

Eliminate first-screen cognitive overload while keeping full depth accessible:
- **First-Screen Clear Canvas Budget (Editorial Breathing Room)**:
  - At `1600×900`, visible opaque/frosted HUD panels MUST leave **`≥ 62%`** of
    the viewport unobstructed (`hudCoveragePct ≤ 38%`) and keep the central
    **`46% × 50%`** hero stage free of HUD cards (`capture_cinema.mjs` v4.5.0
    audits this automatically).
  - Limit the first screen to **at most 3 primary HUD zones** (e.g., compact
    header/title + restrained causal card/controls + slim timeline/pause bar).
  - **First Screen Shows Only What Matters**:
    1. Spatial scale context (if spanning multiple orders of magnitude).
    2. Primary regime/phase switcher or core causal slider (with threshold tick
       marks where applicable).
    3. Live synchronized readouts matched to `audience` depth + a crisp
       1-sentence takeaway.
    4. **Pause / Resume** control so anyone can freeze fast motion mid-frame and
       inspect the 3D scene calmly.
- **Tuck Secondary Labs & Deep Evidence Behind 1-Click Toggles**:
  - Challenges, secondary telemetry plots, energy budgets, explode sliders, and
    multi-parameter labs start **collapsed behind compact header pills** instead
    of competing for screen edges on load.
  - When `evidence=yes`, keep the Principles & Evidence toggle visible with its
    drawer collapsed on load; when `evidence=no`, omit the frontend drawer
    cleanly while keeping internal rigor intact. Returning from exploded views
    must restore normal causal flow visibility automatically.
- **3D Label Z-Layering & Safe-Rect Clamping**:
  - Projected HTML 3D callouts MUST sit *below* drawers (`z-index` under side
    panels) and auto-fade/hide whenever their projected screen rectangle
    intersects any visible HUD card so labels never peek behind telemetry boxes.

## 5. Structural Cutaway Integrity, Sources & Honesty

- **Zero Floating Cutaway Parts**: Every rotating, sliding, suspended, or
  internal component connects cleanly to real physical supports or containment.
- **4–6 Causal Working-Cycle Steps**: Each step causally drives the next,
  synchronizing camera framing, cutaway state, and physical regime without
  jargon dumps.
- **Verb-First Labels & Non-Crossing Callouts**: Name each structure + state
  what it actively does with a concrete verb. Sort projected callouts
  monotonically by screen X (or use non-overlapping anchor placement) so leader
  lines never cross or cover the focal mechanism.
- **Verified Sources & Honest Simplifications**: Include `>= 2–3` unique
  authoritative sources (valid live URLs + non-whitespace verbatim quotes) and
  candid `SIMPLIFIED` statements disclosing scale bridges, illustrative curves,
  and model limits inside `<slug>Specs.ts`.
