<div align="center">

<img src="./skills/ninja-lucid3d/assets/icon.svg" width="80" height="80" alt="Ninja Lucid3D Icon" />

# Ninja Lucid3D

**Turn one everyday sentence into a photorealistic, scientifically rigorous, 60 fps interactive 3D principle explainer — Three.js WebGL2 first, with automatic Blender 5.3 Articulated Draco GLB escalation only when geometry truly demands it.**

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/Docs-English-2563eb?style=for-the-badge" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E6%96%87%E6%A1%A3-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-dc2626?style=for-the-badge" alt="简体中文" /></a>
</p>

<p>
  <a href="https://github.com/NinJaSir/ninja-lucid3d/releases/latest"><img src="https://img.shields.io/github/v/release/NinJaSir/ninja-lucid3d?style=flat-square&color=7c3aed" alt="Latest Release" /></a>
  <a href="https://github.com/NinJaSir/ninja-lucid3d/stargazers"><img src="https://img.shields.io/github/stars/NinJaSir/ninja-lucid3d?style=flat-square&color=eab308" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/badge/License-MIT-10b981?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/Engine-Three.js_WebGL2_%2B_Blender_5.3-0ea5e9?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js + Blender" />
  <img src="https://img.shields.io/badge/Verified-59.9_FPS_%C2%B7_Median_%E2%89%A4_20ms-f59e0b?style=flat-square" alt="59.9 FPS" />
  <img src="https://img.shields.io/badge/Agents-Claude_Code_%7C_Codex_%7C_Antigravity_%7C_Cursor-ec4899?style=flat-square" alt="Multi-Agent Support" />
  <img src="https://img.shields.io/badge/Showcase-15_Scientific_Disciplines-6366f1?style=flat-square" alt="15 Scientific Disciplines" />
</p>

<p>
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#when-pure-threejs-vs-when-blender-hybrid">Three.js vs Blender</a> &nbsp;·&nbsp;
  <a href="#all-8-input-parameters-keyvalue-or-natural-language">8 Parameters</a> &nbsp;·&nbsp;
  <a href="#15-discipline-verified-showcase-prompt--measured-result--real-render">15-Discipline Showcase</a> &nbsp;·&nbsp;
  <a href="#5-stage-production-workflow--anti-reward-hacking-gates">Verification Gates</a> &nbsp;·&nbsp;
  <a href="./examples/README.md">Blueprints</a>
</p>

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/showcase/demo-wing-hybrid.gif" alt="Airliner High-Lift Wing Live 3D Demo" />
      <br />
      <sub><b>Aerospace · Blender 5.3 Draco GLB (473 KB) + Three.js</b><br />Takeoff → 35° Double-Slotted Fowler Approach → Stall → 55° Spoilers → Wingbox Explode</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/showcase/demo-ear-hybrid.gif" alt="Sculpted Human Ear & Cochlea Live 3D Demo" />
      <br />
      <sub><b>Auditory Neuroscience · Blender 5.3 Dual GLB (816 KB) + Web Audio</b><br />Sculpted Pinna → 22.1× Ossicular Lever → Cochlear Tonotopy → 4 kHz Hair-Cell Damage</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/showcase/demo-engine-hybrid.gif" alt="4-Stroke Automotive Engine Live 3D Demo" />
      <br />
      <sub><b>Automotive Thermodynamics · Blender 5.3 Draco GLB (310 KB) + Three.js</b><br />Intake → Compression → Power Expansion → Exhaust → Spark Misfire Toggle</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/showcase/demo-fiber-pure.gif" alt="Subsea Optical Fiber Cable Pure Three.js Live Demo" />
      <br />
      <sub><b>Photonics &amp; Subsea Telecom · 100% Zero-Dependency Pure Three.js</b><br />Peelable Armor → NA Acceptance Cone → Bend TIR → WDM Dispersion → EDFA Repeater</sub>
    </td>
  </tr>
</table>

</div>

---

## Why Ninja Lucid3D?

Most 3D diagram skills stack plastic primitives inside an empty white box — or dump walls of unverified jargon and fake constants onto learners.

**Ninja Lucid3D v4.5.0** is engineered around one non-negotiable rule:

> **Get one complete scientific mechanism 100% right at true 60 fps in an authentic 360° physical world — default to zero-dependency Pure Three.js, escalate to Blender Draco GLB only when geometry hits a real sculptural or CAD ceiling, and never clutter the screen or fabricate constants.**

| Dimension | Generic 3D Diagram Skills | **Ninja Lucid3D v4.5.0** |
|---|---|---|
| **Engineering Fidelity vs Audience** | Downgrades 3D geometry into toy blocks when asked in plain language | **Decoupled**: 3D anatomy, mechanical linkages & cutaways **always default to Specialist Engineering Grade**; `audience` controls ONLY copy simplicity & primary-screen equations |
| **3D Stack (`stack=auto`)** | Hand-coded boxes only OR over-engineers Blender everywhere | **Three.js-First (~75–80% default)**: zero-dependency Pure Three.js by default; escalates to **Blender 5.3 Articulated Draco GLB (`≤ 1 MiB` target) + Three.js** ONLY when hitting 1 of 3 hard geometric ceilings (organic anatomy, boolean-cut cast/molded cavities, sculpted multi-strata relief) |
| **Domain Rigor** | Fabricates constants to sound smart | **Evidence-Bound Mechanism Anchors** (`Term → Meaning → 3D/Causal Consequence → Test`) with strict **`verified / derived / illustrative / unknown`** classification |
| **Co-Creation & Calm HUD** | Black-box one-shot or cramped wall-to-wall UI boxes | **Prototype-First Gates + `≥ 62%` Clear Viewport**: 0 technical questions pre-build, max 3 calm first-screen HUD zones, secondary labs & evidence collapsed by default |
| **Interactivity & Sound** | Passive slide deck or forced beeps | **Physics-Driven Capability Matrix** (`required / optional / not-applicable`): safe `setPointerCapture`/`pointercancel` 3D dragging, solo-flow isolation, default-muted real Web Audio only when physically audible |
| **Surface and depth** | Uniform shading | Medium-specific roughness and micro-normals, contact AO, scale-aware fog, interactive DoF off by default and adaptive quality. The validator flags missing surface channels with an advisory warning. |
| **Verification** | "Looks fine in code" or 30 fps loopholes | **Anti-reward-hacking static validator** (`validate_exhibit.py`: GLB Draco binary header + PMREM `sigma ≤ 0.04` + comment/string stripping) + **Chrome WebGL2 true-60fps dual-threshold gate (`median ≤ 20 ms`, `P95 ≤ 33.4 ms`), exposure & HUD clear-area audit, and real-input Playwright gate** (`capture_cinema.mjs`) |

**Try the starter** — Pause rotation, switch between uniform plastic and Lucid3D PBR at the same angle, then vary roughness under fixed light.

```sh
cd skills/ninja-lucid3d/templates/standalone-vite-app
npm install && npm run dev -- --strictPort  # http://127.0.0.1:5173/
```

---

## When Pure Three.js vs When Blender Hybrid?

| Stay **Pure Three.js** (~75–80% of topics — Default) | Escalate to **Blender Articulated Draco GLB + Three.js** (3 Hard Ceilings) |
|---|---|
| Regular, layered, symmetric, parametric, or formula-driven geometry (micro-structures, optical/wave/field systems, fluid/atmospheric volumes, orbital bodies, planar linkages, clean extruded/lathed mechanisms) | **Ceiling 1 — Free-Form Organic & Anatomical Sculpting**: asymmetric organs, branching vessels/nerves, skeletal articulations, or detailed cellular cross-sections where primitives look artificial |
| Continuous real-time mesh deformation, dynamic clipping planes, or live parametric sweeps | **Ceiling 2 — Boolean-Cut Cast/Molded Shells & Multi-Pipe Curved Cavities**: cast housings, multi-duct curved ports, compound twisted surfaces, or nested mating shells needing crisp CAD wall thickness and fillets |
| Fast iteration, zero external dependencies, tiny offline bundles (`≤ 1 MiB`), or hosts without Blender | **Ceiling 3 — Sculpted Multi-Strata Geological Cutaways or Ornate Relief**: eroded landforms with subterranean cavities, overhangs, stepped strata cliffs, or carved architectural joinery |

---

## Quick Start

### Install the Skill

#### Option A — Universal Agent Skills CLI (Recommended)
Works with **Claude Code**, **OpenAI Codex**, **Google Antigravity**, and **Cursor**:

```bash
npx skills add NinJaSir/ninja-lucid3d
```

Target specific agents:

```bash
npx skills add NinJaSir/ninja-lucid3d -a claude-code -a codex -a antigravity
```

#### Option B — Claude Code Plugin Marketplace

```text
/plugin marketplace add NinJaSir/ninja-lucid3d
/plugin install ninja-lucid3d@ninja-lucid3d
```

#### Option C — Manual Copy

```bash
# Project-local (.agents/skills/)
cp -R skills/ninja-lucid3d /path/to/your-project/.agents/skills/ninja-lucid3d

# Global Antigravity / Codex / DeepSeek Harness
cp -R skills/ninja-lucid3d ~/.gemini/config/skills/ninja-lucid3d
cp -R skills/ninja-lucid3d ~/.codex/skills/ninja-lucid3d
cp -R skills/ninja-lucid3d ~/.dsh/skills/ninja-lucid3d
```

*(Optional)* Starting in an empty folder? Copy the zero-config Vite + React + Three.js starter first (includes zero-404 inline SVG favicon):

```bash
cp -R skills/ninja-lucid3d/templates/standalone-vite-app my-exhibit
cd my-exhibit && npm install && npm run dev
```

*(Optional)* Want `stack=auto` to escalate sculpted organic or cast-CAD subjects to **Blender Hybrid Draco GLBs**? Install Blender 5.2+ / 5.3+ locally (`brew install --cask blender` on macOS). Without Blender, `ninja-lucid3d` runs 100% pure Three.js automatically with zero errors.

See [docs/PLATFORM-INSTALL.md](./docs/PLATFORM-INSTALL.md) for Playwright & headless verification details.

---

## User Guide: One Sentence → Cinema-Grade 3D World

You only need **one plain sentence**. Every control parameter has a silent smart default (zero extra confirmation turns unless you explicitly override it).

### All 8 Input Parameters (`key=value` or Natural Language)

| # | Parameter | Values | Default | Extra Turn? | What It Controls |
|---|---|---|---|---|---|
| 1 | **`topic`** *(required)* | Any physical/biological/engineering prompt | — | 0–1 plain question at Gate ① only if materially ambiguous | Compiles 3–5+ evidence-bound mechanism anchors |
| 2 | **`evidence`** | `yes` \| `no` | **`yes`** | **No (silent default)** | `yes`: shows Principles & Evidence toggle button (drawer collapsed on first screen); `no`: hides frontend button & drawer cleanly while keeping internal `SOURCES` & scientific rigor 100% intact |
| 3 | **`audience`** | `auto` \| `kids` \| `k12` \| `general` \| `expert` | `auto` | Gate ① only if ambiguous | Controls **ONLY** UI wording, analogies & primary-screen formula exposure — **never downgrades 3D structural fidelity** |
| 4 | **`stack`** | `auto` \| `threejs` \| `hybrid` | `auto` | **No** | **Three.js-First default**; escalates to Blender articulated Draco GLB (`≤ 1 MiB` target) + Three.js live physics ONLY when Blender is installed & geometry hits one of the 3 hard ceilings |
| 5 | **`mode`** | `interactive` \| `auto` | `interactive` | Controls Gate ①/② pauses | `interactive`: builds playable core first, then proposes 2–3 plain deepening branches; `auto`: zero interruptions end-to-end |
| 6 | **`lang`** | `auto` \| `zh-CN` \| `en` | `auto` | No | Automatically matches your prompt language across all 3D labels, HUD controls, and explanations |
| 7 | **`audio`** | `auto` \| `off` | `auto` | No | `auto`: derives audio eligibility from physical acoustics — enables default-muted Web Audio ONLY when the phenomenon produces real audible vibration (20 Hz–20 kHz in a medium) that aids understanding; marks silent domains `not-applicable`. `off`: disables all audio modules |
| 8 | **`preset`** | `standalone` \| `embed` | `standalone` | No | `standalone`: full exhibit page; `embed`: compact card/iframe-ready HUD (pairs great with `evidence=no`) |

### Copy-Paste Prompt Recipes

```text
# 1. Everyday 1-liner (defaults: evidence=yes, stack=auto, mode=interactive)
Use ninja-lucid3d to explain how a 2 nm GAA transistor switches with voltage and why electrons leak through quantum tunneling.

# 2. Ultra-clean embeddable display with Principles & Evidence drawer hidden
Use ninja-lucid3d to explain how the human ear turns air vibrations into brain signals, evidence=no, preset=embed.

# 3. Zero-dependency pure Three.js with full primary-screen engineering equations
Use ninja-lucid3d to explain how a commercial airliner wing generates lift, stalls, and deploys flaps, stack=threejs, audience=expert.

# 4. One-shot autonomous flagship build (zero pauses)
Use ninja-lucid3d to explain how a 4-stroke automotive engine turns gasoline combustion into wheel power, mode=auto.
```

### How Prototype-First Co-Creation Works (`mode=interactive`)

1. **Turn 1 — You send 1 plain sentence**: *"Use ninja-lucid3d to explain how an airliner wing lifts 300 tons into the sky."*
   - Agent silently resolves all 8 parameters, asks **0 technical questions**, delivers a verified 60 fps interactive core, and proposes **2–3 plain-language specialist deepening branches (Gate ②)** (e.g., high-angle stall separation, takeoff/landing high-lift flaps, wingtip vortices).
2. **Turn 2 — You pick in plain words**: *"Add stall separation and landing flaps so I can compare retracted vs deployed lift."*
   - Agent upgrades the exact live prototype with curved Fowler flaps, stall eddies, and updated invariant unit tests, then re-verifies at 59.9 FPS.

---

## 15-Discipline Verified Showcase (Prompt → Measured Result → Real Render)

Every showcase below was generated directly by `ninja-lucid3d` from a single natural-language prompt and verified live in headless Chrome WebGL2 (`0` console errors, `0` page errors, **59.9 FPS** active-drag fluency).

> **Native Bilingual Output (`lang=auto`)**: The showcase renders below were captured from Chinese prompts; send an English prompt (or pass `lang=en`) and every 3D label, HUD control, causal step, and evidence drawer renders natively in English.

---

### 01 · Aerospace Engineering & Fluid Dynamics — Commercial Airliner High-Lift Wing (`Blender Hybrid`)

> **Prompt**: `"Use ninja-lucid3d to explain how a commercial airliner wing generates lift and uses its complete high-lift system across takeoff, climb, cruise, approach descent, stall, and touchdown braking, stack=auto, evidence=yes"`

- **Result**: **Blender 5.3 Draco GLB (`473 KB`, `63,202 tris`, 17 articulated joints) + Three.js (`1,938 LOC`)**. Concave curved Fowler flap shroud cove (stows flush at `0°`, opens double aerodynamic slots at `35°`), leading-edge slats, machined jackscrew carriage inside sculpted canoe fairings, 55° hydraulic ground spoilers, twin-spar fuel-tank wingbox cutaway, and 6 flight phases separating pitch `θ`, flight path `γ`, and AoA `α = θ − γ`.
- **Verified**: Blender `qa_check` + `check_export` PASS · **11/11** Vitest · **23/23** Playwright real inputs · **59.9 FPS / P95 16.8 ms** (0 drops).

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/01-wing-approach.jpg" alt="Airliner Wing Approach Double-Slotted Fowler Flap" /><br /><sub>Approach descent (θ +4°, γ −3°, α 7°): slats &amp; 35° Fowler flaps with curved cove slot flow</sub></td>
    <td width="50%"><img src="./docs/showcase/01-wing-wingbox.jpg" alt="Twin-Spar Torsion Wingbox Cutaway" /><br /><sub>Liftable upper skin revealing twin spars, stringers, flanged ribs &amp; fuel-tank bulkheads</sub></td>
  </tr>
</table>

---

### 02 · Human Anatomy & Auditory Neuroscience — Ear, Ossicles & Organ of Corti (`Blender Hybrid`)

> **Prompt**: `"Use ninja-lucid3d to explain how the human ear amplifies air sound waves into neural signals the brain understands, and why loud noise damages high-frequency hearing first, stack=auto, evidence=yes"`

- **Result**: **Blender 5.3 Dual GLB (`816 KB` total: `76,136 tris` + `38,878 tris`) + Three.js (`1,797 LOC`) + default-muted Web Audio pure-tone synthesis**. Sculpted human pinna & temporal bone, anatomical malleus–incus–stapes impedance-matching lever (`22.1×` ideal pressure ratio), Greenwood frequency-place spiral cochlea (`125 Hz` apex ↔ `8 kHz` base), and 38k-tri Organ of Corti showing **`24.001 dB`** 4 kHz audio attenuation (`~0 dB` at 250 Hz).
- **Verified**: Blender `qa_check` + `check_export` PASS · **8/8** Vitest · **23/23** Playwright · **59.9 FPS / P95 16.7 ms** (0 drops).

<table>
  <tr>
    <td colspan="2"><img src="./docs/showcase/02-ear-overview.jpg" alt="Sculpted Human Ear Full Pathway" /><br /><sub>Full auditory pathway: sculpted pinna, acoustic canal waves, ossicles, spiral cochlea &amp; auditory cortex</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="./docs/showcase/02-ear-ossicles.jpg" alt="Anatomical Malleus Incus Stapes Lever" /><br /><sub>Anatomical malleus, incus &amp; stapes stirrup delivering 22.1× middle-ear pressure gain</sub></td>
    <td width="50%"><img src="./docs/showcase/02-ear-corti.jpg" alt="Organ of Corti High-Frequency Hair Cell Damage" /><br /><sub>38k-tri Organ of Corti: basal 4 kHz OHC stereocilia damage &amp; 24.0 dB audio attenuation</sub></td>
  </tr>
</table>

---

### 03 · Automotive Powertrain & Thermodynamics — 4-Stroke Engine & Drivetrain (`Blender Hybrid`)

> **Prompt**: `"Use ninja-lucid3d to explain how a 4-stroke car engine turns burning gasoline into wheel power, mode=auto"`

- **Result**: **Blender 5.3 Draco GLB (`310 KB`, `45,008 tris`) + Three.js + default-muted Web Audio mechanical/combustion synthesis**. DOHC valves & coil springs, 3-ring piston, bronze I-beam connecting rod, 3-gear reduction (`2 crank revs → 1 wheel rev`), CV half-shaft & treaded drive wheel; users can **grab and hand-crank the 3D gears directly** and toggle spark ignition off to compare real combustion torque vs external coasting. Also tested across workshop-bay removable-shell configurations (`471 KB` Draco, `76,380 tris`, 0 drops).
- **Verified**: Blender `qa_check` + `check_export` PASS · **6/6** Vitest · **19/19** Playwright · **59.9 FPS / P95 16.7 ms** · HUD coverage `12.5%`.

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/11-engine-power.jpg" alt="4-Stroke Engine Power Stroke" /><br /><sub>Power stroke (435° CA): spark-ignited gas drives piston, conrod &amp; 2:1 reduction gears to wheel</sub></td>
    <td width="50%"><img src="./docs/showcase/11-engine-misfire.jpg" alt="4-Stroke Engine Spark Misfire Comparison" /><br /><sub>Spark ignition off: piston still descends under momentum, but combustion torque drops to 0%</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="./docs/showcase/11-engine-workshop.jpg" alt="Workshop Bay Cutaway Variant with Removable Shell" /><br /><sub>Alternative workshop-bay cutaway (471 KB Draco, 76k tris, 0 drops) with hand-crank flywheel &amp; toggleable outer block</sub></td>
  </tr>
</table>

---

### 04 · Extreme-UV Nanofabrication — 13.5 nm EUV Lithography Scanner (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how an EUV lithography machine uses 13.5 nm light and multilayer mirrors to print nanometer circuits onto a silicon wafer."`

- **Result**: Pure Three.js vacuum optical chamber contrasting CO₂ dual-pulse tin-droplet plasma excitation, 6° oblique reflective Mo/Si Bragg multilayer mirrors (explaining why glass lenses absorb 13.5 nm EUV), 4:1 demagnification onto a rainbow-diffracting silicon wafer, nanoscale 3D mask absorber shadowing (`h tan θ / 4`), pellicle protection, and interactive exposure-dose resist profile.
- **Verified**: **9/9** Vitest · **0** errors/warnings · **59.9 FPS / P95 16.8 ms**.

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/12-euv-optics.jpg" alt="EUV Lithography Scanner Optical Path" /><br /><sub>Vacuum optical train: CO₂ dual-pulse tin plasma → 6° reflective mask → Mo/Si mirrors → wafer</sub></td>
    <td width="50%"><img src="./docs/showcase/12-euv-mask-shadowing.jpg" alt="EUV 3D Mask Absorber Shadowing" /><br /><sub>Nanoscale 3D mask shadowing: oblique 6° incidence causes horizontal vs vertical line width bias</sub></td>
  </tr>
</table>

---

### 05 · Photonics & Subsea Telecommunications — Optical Fiber, NA Cone & EDFA (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how a hair-thin subsea optical fiber carries multi-channel light signals across 10,000 km of ocean."`

- **Result**: Pure Three.js interactive peeling slider stripping steel armor, polyethylene insulation, 10 kV DC copper conductor, cladding (`n = 1.44`), and 9 μm glass core into an inline coiled Erbium-Doped Fiber Amplifier (EDFA). Includes a live **Numerical Aperture (`NA = 0.342`) acceptance-cone incidence slider**, tight-bend leakage threshold, WDM wavelength dispersion, and separate power amplification vs dispersion compensation controls.
- **Verified**: **6/6** Vitest · **15** verified views · **59.9 FPS / P95 16.8 ms**.

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/14-fiber-cable.jpg" alt="Subsea Optical Fiber Cable & EDFA Repeater" /><br /><sub>Continuous layer peel from steel tensile armor &amp; 10 kV power tube to 9 μm core &amp; EDFA coil</sub></td>
    <td width="50%"><img src="./docs/showcase/14-fiber-na-cone.jpg" alt="Optical Fiber Numerical Aperture Acceptance Cone" /><br /><sub>Interactive incidence slider testing the 19.98° NA acceptance cone &amp; total internal reflection</sub></td>
  </tr>
</table>

---

### 06 · Semiconductor & Quantum Physics — 2 nm GAA Transistor & Quantum Tunneling (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how a transistor inside a microchip uses voltage to switch on and off, and why shrinking to 2 nm causes leakage current."`

- **Result**: Pure Three.js in only **868 LOC** (`audio=not-applicable`). Busts the #1 semiconductor myth upfront (*"2 nm is a process node name — IBM's published 2 nm research chip uses a 12 nm gate length"*), models 3 horizontally stacked silicon nanosheets wrapped in High-κ dielectric & gold metal gate, lets users **drag the 3D gold gate directly**, and shrinks gate length (`16 nm → 6 nm`) while plotting DIBL barrier lowering and evanescent wave tunneling.
- **Verified**: **9/9** Vitest · **17/17** Playwright + **6/6** pointer-recovery tests · **59.9 FPS / P95 16.8 ms**.

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/03-transistor-2nm.jpg" alt="2 nm GAA Transistor Conduction" /><br /><sub>Gate-All-Around nanosheets conducting electrons above threshold voltage</sub></td>
    <td width="50%"><img src="./docs/showcase/03-transistor-tunneling.jpg" alt="Short-Channel 6 nm Quantum Tunneling Leakage" /><br /><sub>Gate shortened to 6 nm at 0.00 V: narrowed energy barrier leaks evanescent electron wave</sub></td>
  </tr>
</table>

---

### 07 · Botany & Cell Bioenergetics — Photosynthesis, Compensation Point & Respiration (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain plant photosynthesis and cellular respiration."`

- **Result**: Pure Three.js broadleaf histology cross-section (veined upper epidermis, columnar palisade parenchyma, spongy mesophyll air spaces, and **one true shared stoma** with paired guard cells). At the **Light Compensation Point (`2.00 − 2.00 = 0.00`)**, external net exchange vanishes completely while **all four internal O₂/CO₂ pathways remain active** and respiration stays invariant across Day/Dusk/Night.
- **Verified**: **9/9** Vitest · **25/25** Playwright + **8/8** pointer-recovery tests · **59.9 FPS / P95 16.8 ms**.

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/04-leaf-daylight.jpg" alt="Daylight Net O2 Release" /><br /><sub>Bright daylight (80/100): photosynthesis (+4.00) outpaces respiration (−2.00) → net O₂ release</sub></td>
    <td width="50%"><img src="./docs/showcase/04-leaf-photosynthesis.jpg" alt="Light Compensation Point Zero Net Flux" /><br /><sub>Light Compensation Point: external gas exchange vanishes while internal chloroplast–mitochondrion cycling continues</sub></td>
  </tr>
</table>

---

### 08 · Musical Acoustics & Precision Linkages — Grand Piano Double-Escapement Action (`Pure Three.js + Web Audio`)

> **Prompt**: `"Use ninja-lucid3d to explain why a grand piano hammer never sticks to the string and how double escapement enables 12+ rapid note repetitions per second."`

- **Result**: Pure Three.js A4 single-key cutaway with live synthesized Web Audio piano acoustics (`pp / mf / ff` velocity & sustain pedal). Models balance pin, wippen, jack, repetition lever, let-off regulation (`2 mm` normal vs `0 mm` hammer blocking fault!), backcheck capture, felt compression, and sympathetic octave/fifth string resonance when the sustain pedal lifts the dampers.
- **Verified**: **5/5** Vitest · **12.06 strikes/s** rapid-trill verified · **59.9 FPS / P95 16.7 ms** (0 drops).

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/13-piano-escapement.jpg" alt="Grand Piano Double-Escapement Linkage" /><br /><sub>A4 double-escapement mechanism: jack let-off, repetition lever &amp; backcheck capture</sub></td>
    <td width="50%"><img src="./docs/showcase/13-piano-resonance.jpg" alt="Sustain Pedal Sympathetic String Resonance" /><br /><sub>Sustain pedal engaged: lifted dampers unlock sympathetic E5 fifth &amp; A5 octave harmonics</sub></td>
  </tr>
</table>

---

### 09 · Electrochemistry & Energy Storage — NMC 811 Lithium-Ion Cell & Thermal Runaway (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how a lithium-ion battery charges and discharges, why cold fast-charging hurts it, and how nail penetration triggers thermal runaway."`

- **Result**: Dual-scale prismatic aluminum cell cutaway showing layered graphite anode, microporous separator, NMC 811 cathode particles, solo-trackable internal `Li⁺` vs external `e⁻`, `−10 °C` cold fast-charge lithium dendrite plating, and 3-stage thermal runaway (`90 °C SEI → 130 °C separator shutdown → 180 °C cathode O₂ release`) comparing `100%` vs `20%` SOC nail tests.
- **Verified**: **5/5** Vitest · **0** errors/warnings · **59.9 FPS / P95 16.7 ms**.

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/08-battery-nmc811.jpg" alt="NMC 811 Lithium-Ion Cell Cutaway" /><br /><sub>Dual-scale cell cutaway with solo-trackable Li⁺ ion migration &amp; external electron circuit</sub></td>
    <td width="50%"><img src="./docs/showcase/08-battery-runaway.jpg" alt="Nail Penetration Stage-3 Cathode Oxygen Release" /><br /><sub>100% SOC nail penetration: separator breach triggers internal short &amp; 180 °C cathode O₂ release</sub></td>
  </tr>
</table>

---

### 10 · Mesoscale Meteorology & Atmospheric Physics — Supercell Thunderstorm & Tornado (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how warm moist air and wind shear build a supercell thunderstorm and tornado, and why tightening the vortex multiplies wind speed."`

- **Result**: Open Great Plains 360° landscape with volumetric anvil supercell, 6-stage lifecycle (calm → cumulus → shear → mesocyclone tilt → touchdown → rope-out), interactive vortex radius slider verifying angular-momentum conservation (`r · v_θ ≈ const`), longitudinal funnel cutaway exposing invisible ground-level debris winds & central downdraft eye, and multi-vortex suction swaths.
- **Verified**: **4/4** Vitest · **13/13** views · **59.9 FPS / P95 16.7 ms** (0 drops).

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/09-tornado-supercell.jpg" alt="Supercell Thunderstorm & Multi-Vortex Tornado" /><br /><sub>Full Great Plains supercell thunderstorm with mesocyclone inflow &amp; tornado touchdown</sub></td>
    <td width="50%"><img src="./docs/showcase/09-tornado-section.jpg" alt="Longitudinal Funnel Cutaway & Invisible Ground Winds" /><br /><sub>Longitudinal cutaway exposing invisible near-ground damaging winds &amp; central downdraft eye</sub></td>
  </tr>
</table>

---

### 11 · Cardiology & Hemodynamics — Human Heart, Mitral Regurgitation & Coronary Flow (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how the human heart pumps blood to both the whole body and itself, including valve mechanics and mitral regurgitation."`

- **Result**: Four-chamber solid myocardial cutaway with synchronized AV & semilunar valves, chordae tendineae & papillary muscles, solo-trackable arterial/venous/SA→AV conduction/coronary streams, live aortic vs diastolic coronary waveform, and toggleable **mitral valve regurgitation** (forward EF `60% → 30%`, total EF `60%`).
- **Verified**: **0** errors/warnings · **11** views · **59.9 FPS / P95 16.7 ms**.

![Human Heart Mitral Valve Regurgitation & Coronary Perfusion](./docs/showcase/05-heart-hemodynamics.jpg)

---

### 12 · Nuclear Engineering & Thermal-Hydraulics — Gen-III Pressurized Water Reactor (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how a pressurized water nuclear reactor controls chain reactions, generates electricity, and why it cannot explode like a nuclear bomb."`

- **Result**: Multi-vessel cutaway — reactor pressure vessel with movable control rods, `15.5 MPa` pressurizer preventing boiling, U-tube steam generator separating primary/secondary loops, and multi-stage steam turbine. Demonstrates `k_eff = 1` criticality, negative void-coefficient self-shutdown, SCRAM decay heat, and Xenon-135 poisoning.
- **Verified**: **5/5** Vitest · **0** errors/warnings · **59.9 FPS / P95 16.7 ms** (0 drops).

![Gen-III Pressurized Water Reactor Cutaway](./docs/showcase/06-nuclear-pwr.jpg)

---

### 13 · Precision Horology & Classical Mechanics — Skeleton Mechanical Watch & Tourbillon (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how a mechanical watch keeps exact 8-beats-per-second time without a battery, and what a tourbillon actually fixes."`

- **Result**: Horologist's workbench fixture holding a brass-and-blued-steel skeleton movement with mainspring barrel, gear train, Swiss lever escapement locking/unlocking at `4 Hz / 8 beats/s`, `1/5×` & `1/20×` slow motion, 60-second tourbillon gravity-poise averaging, and low-power amplitude drop.
- **Verified**: **5/5** Vitest · **0** errors/warnings · **59.9 FPS / P95 16.8 ms**.

![Skeleton Mechanical Watch Escapement & Tourbillon](./docs/showcase/07-watch-tourbillon.jpg)

---

### 14 · Civil Hydraulics & Maritime Engineering — Panama Canal Gravity Locks (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how the Panama Canal lifts a 100,000-ton cargo ship 26 meters without water pumps."`

- **Result**: Tropical 3-stage Gatún Locks cutaway (`4.4 m → 12.9 m → 26.0 m`) showing miter gates, stepped concrete chambers, sub-floor gravity-fed water culverts & valves equalizing head height purely by gravity, solo-trackable water flow, and bidirectional up-lock / down-lock ship transit.
- **Verified**: **5/5** Vitest · **0** errors/warnings · **59.9 FPS / P95 16.8 ms**.

![Panama Canal 3-Stage Gravity Water Locks](./docs/showcase/15-panama-locks.jpg)

---

### 15 · Deep-Sea Geology & Chemosynthetic Ecology — Abyssal Black Smoker Vent (`Pure Three.js`)

> **Prompt**: `"Use ninja-lucid3d to explain how 350 °C hydrothermal black smoker vents at 4,000 m depth build mineral chimneys and sustain giant tube worms without sunlight."`

- **Result**: 4,000 m abyssal East Pacific Rise seascape contrasting `40.3 MPa` deep-sea non-boiling fluid vs `50 m` shallow boiling, 3-stage anhydrite (`CaSO₄`) → sulfide chimney accretion, live stoichiometric chemosynthesis experiment (`H₂S + 2O₂ → SO₄²⁻ + 2H⁺`), and macro cutaway of mouthless *Riftia* giant tube worms feeding symbiotic bacteria.
- **Verified**: **4/4** Vitest · **0** errors/warnings · **59.9 FPS / P95 16.7 ms**.

![4,000 m Deep-Sea Hydrothermal Black Smoker Vent & Tube Worms](./docs/showcase/10-hydrothermal-vent.jpg)

---

## 5-Stage Production Workflow & Anti-Reward-Hacking Gates

1. **Stage 1 — Parameter Resolution, Mechanism Anchors & Gate ①**: Resolves the 8 input parameters silently, compiles 3–5+ evidence-bound mechanism anchors (`verified / derived / illustrative / unknown`), selects `stack` (Three.js-First vs 3-Ceiling Blender Hybrid) autonomously, and pauses only if material ambiguity warrants 1 plain question.
2. **Stage 2 — Frozen Contract (`<slug>Types.ts` & `<slug>Specs.ts`)**: Locks TypeScript types, verified equations, invariants, causal steps, cameras, verbatim external citations, and honest simplifications before geometry or UI.
3. **Stage 3 — Modular WebGL2 Build**: Builds procedural PBR or Blender 5.3 articulated Draco GLB (`≤ 1 MiB` target, `qa_check` + `check_export`), native 360° physical world, live physics/flows, optional default-muted Web Audio, safe pointer-capture renderer, and calm 3-zone HUD (`≥ 62%` clear canvas).
4. **Stage 4 — Anti-Reward-Hacking Static + Live Real-Input WebGL2 Gate**:
   ```bash
   # 1. Comment- and string-stripped static validation + GLB Draco & PMREM sigma audit
   python3 skills/ninja-lucid3d/scripts/validate_exhibit.py <path-to-exhibit-dir>

   # 2. Strict TypeScript & pure-physics invariant unit tests
   npx tsc --noEmit && npx vitest run

   # 3. Live Chrome WebGL2 capture, <canvas> pixel check, true-60fps dual gate, HUD hygiene & real inputs
   node skills/ninja-lucid3d/scripts/capture_cinema.mjs \
     --url http://127.0.0.1:5173/<entry>.html \
     --shots /tmp/shots.json \
     --interactions /tmp/interactions.json \
     --out /tmp/capture \
     --max-median 20.0 --max-p95 33.4 --fail-on-jank
   ```
5. **Stage 5 — Evidence-Backed Handover & Gate ② Deepening**: Presents inspected frames, real-input outcomes, measured median/P95 FPS, visual hygiene metrics, explicit simplifications, and 2–3 plain-language specialist deepening branches.

---

## Repository Structure

```text
ninja-lucid3d/
├── .claude-plugin/marketplace.json             # Claude Code Marketplace manifest (v4.5.0)
├── skills/ninja-lucid3d/                       # Portable Agent Skill package
│   ├── SKILL.md                                # Core skill instructions (v4.5.0 + 8-param contract)
│   ├── agents/openai.yaml                      # OpenAI Codex metadata
│   ├── assets/icon.svg                         # Vector skill icon
│   ├── references/                             # Progressive-disclosure engineering manuals
│   │   ├── expert-prompt-compiler.md           # Decoupled fidelity, anchor compiler & gates
│   │   ├── interaction-and-sound-standard.md   # Capability matrix & safe pointer lifecycle
│   │   ├── optional-glb-mount-contract.md      # Three.js-First vs 3-Ceiling Blender Draco GLB spec
│   │   ├── pedagogy-and-cutaway-standard.md    # Inquiry-driven visual clarity & HUD budget
│   │   ├── procedural-modeling-taxonomy.md     # Solid CAD & organic modeling patterns
│   │   ├── pbr-materials-and-shaders.md        # Periodic PBR maps & anti-moiré laws
│   │   ├── cinema-lighting-and-optics.md       # PMREM (sigma <= 0.04), ACES & figure-ground optics
│   │   └── visual-critique-rubric.md           # 4-Axis visual & comprehension rubric
│   ├── scripts/
│   │   ├── validate_exhibit.py                 # Static validator + GLB Draco & PMREM sigma audit
│   │   └── capture_cinema.mjs                  # WebGL2 capture, true-60fps dual gate & HUD/input checks
│   └── templates/
│       ├── exhibit-contract.ts                 # Reusable TypeScript exhibit contract
│       └── standalone-vite-app/                # Zero-config Vite + React + Three.js starter
├── docs/
│   ├── showcase/                               # 15-discipline renders & 4 live WebGL2 GIFs
│   ├── ARCHITECTURE.md
│   └── PLATFORM-INSTALL.md
└── examples/                                   # Worked cross-domain blueprints
```

---

## Worked Blueprints & Contributing

- Explore cross-domain mechanism blueprints in [examples/README.md](./examples/README.md) and system architecture in [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).
- Contributions, new discipline blueprints, and verification improvements are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## License

MIT — see [LICENSE](./LICENSE).
