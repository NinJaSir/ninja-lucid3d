# Changelog

All notable public releases of `ninja-lucid3d` are documented here.

## [v4.5.0] - 2027-01-02

- Match surface variation and contact occlusion to optical properties and geometry.
- Condition atmospheric depth on scale and scattering. Keep interactive DoF off by default and protect frame time with adaptive quality.
- Add an advisory Anti-Flat-Plastic check and regression cases to the static validator.
- Compare uniform plastic and textured PBR in the existing rotating starter, with controllable roughness, light and viewpoint.

## [v4.4.0] - 2026-12-30 (Initial Public Open-Source Release)

### Highlights
- **Universal 8-Parameter Silent-Default Input Contract (`SKILL.md`)**:
  - Only `topic` (a single plain-language sentence) is required; `evidence=yes|no`, `audience`, `stack=auto|threejs|hybrid`, `mode=interactive|auto`, `lang`, `audio=auto|off`, and `preset=standalone|embed` resolve silently without adding confirmation friction.
- **Decoupled Specialist Engineering Fidelity**:
  - 3D structural, anatomical, and kinematic fidelity always default to specialist grade; `audience` controls only prose clarity, analogies, and primary-screen formula exposure.
- **Three.js-First, Strict 3-Ceiling Blender Draco GLB Hybrid Architecture**:
  - Stays zero-dependency Pure Three.js for ~75–80% of topics (and hosts without Blender), escalating to Blender articulated Draco GLB (`≤ 1 MiB` target) + Three.js live physics only for free-form organic anatomy, boolean-cut cast/molded cavities, or sculpted multi-strata geological/architectural relief.
- **Evidence-Bound Mechanism Anchors & Prototype-First Co-Creation**:
  - Classifies every quantitative value (`verified / derived / illustrative / unknown`), enforces calm 3-zone first-screen HUDs (`≥ 62%` clear canvas), safe pointer capture/recovery (`setPointerCapture` + `pointercancel`), and physics-driven default-muted Web Audio.
- **Anti-Reward-Hacking Dual Verification Gates**:
  - `scripts/validate_exhibit.py`: comment- and string-stripped static checks, unique steps/URLs, GLB binary Draco/size/triangle audit, and Three.js `PMREMGenerator` `sigma ≤ 0.04` hygiene.
  - `scripts/capture_cinema.mjs`: headless Chrome WebGL2 `<canvas>` pixel verification, true-60fps dual-threshold active-drag gate (`median ≤ 20 ms`, `P95 ≤ 33.4 ms`), exposure & HUD clear-area telemetry, and real Playwright user-input checks.
- **15-Discipline Bilingual Showcase & Multi-Agent Packaging**:
  - Supports Claude Code, OpenAI Codex, Google Antigravity, Cursor, and portable Agent Skills (`npx skills add NinJaSir/ninja-lucid3d`), backed by 15 verified cross-disciplinary exhibits and 4 live WebGL2 showcase GIFs.
