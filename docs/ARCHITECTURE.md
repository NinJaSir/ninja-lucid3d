# Ninja Lucid3D v4.5.0 Architecture

Ninja Lucid3D is built on one core premise: **photorealism without clarity is a
video game; clarity without structural fidelity is a textbook clip-art
diagram.** Every layer of the skill is designed from domain-agnostic physical,
geometric, optical, and pedagogical first principles.

---

## 1. Progressive-Disclosure Skill Architecture

Following the [Agent Skills](https://agentskills.io) specification, the skill
keeps its always-loaded `SKILL.md` concise and loads deeper engineering manuals
from `references/` on demand:

```text
skills/ninja-lucid3d/
├── SKILL.md                               # Always loaded: 8-param contract & 5-stage workflow
├── agents/openai.yaml                     # OpenAI Codex UI metadata
├── assets/icon.svg                        # Vector skill icon
├── references/
│   ├── expert-prompt-compiler.md          # Decoupled fidelity, anchor compiler & gates
│   ├── interaction-and-sound-standard.md  # Physical capability matrix, pointer lifecycle & acoustics
│   ├── optional-glb-mount-contract.md     # Blender-to-Three.js articulated GLB hybrid spec
│   ├── pedagogy-and-cutaway-standard.md   # Inquiry-driven clarity & unified flow grammar
│   ├── procedural-modeling-taxonomy.md    # Universal 3D geometry & cutaway patterns
│   ├── pbr-materials-and-shaders.md       # Periodic maps, anti-moiré laws & optical physics
│   ├── cinema-lighting-and-optics.md      # Scene-derived HDR PMREM, shadows & 60 fps ACES
│   └── visual-critique-rubric.md          # 4-Axis visual, interaction & comprehension scoring
├── scripts/
│   ├── validate_exhibit.py                # Comment- & string-stripped static auditor
│   └── capture_cinema.mjs                 # Chrome WebGL2 capture, <canvas> check, active P95 & inputs
└── templates/
    ├── exhibit-contract.ts                # Reusable TypeScript state/telemetry contract
    └── standalone-vite-app/               # Minimal runnable Vite + React + Three.js app
```

---

## 2. Five Architectural Pillars (v4.5.0)

1. **8-Parameter Silent-Default Input Contract**: Only `topic` is required;
   `evidence=yes|no`, `audience`, `stack=auto|threejs|hybrid`, `mode`, `lang`,
   `audio=auto|off`, and `preset` resolve silently without adding confirmation
   friction.
2. **Decoupled Specialist Engineering Fidelity & Instancing Discipline**: 3D
   structural, anatomical, and kinematic precision ALWAYS default to specialist
   grade; `audience` controls ONLY prose clarity, analogies, and primary-screen
   equation exposure. Repeated structural elements share instanced geometry to
   stay lean and locked at 60 fps.
3. **Three.js-First, Strict 3-Case `stack=auto` Escalation**: Uses
   zero-dependency pure Three.js for ~75–80% of topics (or any host without
   Blender); escalates to Blender articulated **Draco GLB (`≤ 1 MiB` target,
   `qa_check` + `check_export` passed)** + Three.js live physics shell ONLY when
   Blender is present AND the subject hits one of 3 hard geometric ceilings
   (free-form organic anatomy, boolean-cut cast/molded cavities, or sculpted
   multi-strata terrain/relief).
4. **Evidence-Bound Anchors, Calm HUD Budget & Optical Hygiene**: Every
   quantitative value is classified (`verified / derived / illustrative /
   unknown`), first-screen HUD leaves `≥ 62%` clear canvas (`≤ 3` zones),
   hero subjects maintain clear figure-ground contrast with restrained bloom,
   and `PMREMGenerator.fromScene` stays at `sigma ≤ 0.04`.
5. **Anti-Reward-Hacking Stage 4 Verification**: Combines comment- and
   string-stripped static auditing + GLB Draco binary header + PMREM sigma
   checks (`validate_exhibit.py` v4.5.0), strict TypeScript & pure-physics unit
   tests, and headless Chrome WebGL2 `<canvas>` pixel checks, **dual-threshold
   true-60fps gate (`median ≤ 20 ms`, `P95 ≤ 33.4 ms`)**, load-time audit,
   exposure & HUD clear-area telemetry, and real Playwright user-input
   assertions (`capture_cinema.mjs` v4.5.0).

---

## 3. Comparison vs Flat Cutaway Skills

| Capability | Flat Diagram Skills | **Ninja Lucid3D v4.5.0** |
|---|---|---|
| Environment | Blank backdrop / rigid studio room | Autonomous 360° native physical world derived from the phenomenon |
| Engineering Fidelity | Downgraded primitives for plain prompts | Always specialist-grade topology & kinematics; optional Blender Draco GLB hybrid |
| Domain Rigor | Unverified constants / jargon padding | Evidence-bound mechanism anchors + explicit `verified/derived/illustrative/unknown` |
| Interactivity & Audio | Passive slides or forced gimmicks | Physical capability matrix, occlusion-safe pointer capture recovery, physics-based audio |
| Verification | Manual visual glance | Static validator + live WebGL2 active-drag P95 & real-input Playwright gate |
