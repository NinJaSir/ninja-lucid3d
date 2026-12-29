# Physics-Driven 3D Interactivity & Safe Input Standard

The universal non-negotiable requirement for every `ninja-lucid3d` exhibit is:
> **The viewer can manipulate or probe at least one physically meaningful state
> and observe explainable, scientifically verifiable 3D causal feedback.**

Do **NOT** blindly bolt every interactive gadget (3D dragging + quiz cards +
sound effects + explode sliders) onto every subject, and do **NOT** decide
capabilities by matching a hardcoded list of past subjects. Derive a
**Capability Matrix** in `<slug>Specs.ts` directly from the subject's physical
laws, marking each capability `required`, `optional`, or `not-applicable` with
an explicit physical or pedagogical justification.

---

## 1. First-Principles Capability Selection Matrix (By Physical System Class)

| Physical System Class | Direct 3D Manipulation | Single-Flow Solo Track | Cutaway / Section | Micro-Challenge | Procedural Web Audio (`audio=auto`) |
|---|---|---|---|---|---|
| **Macroscopic Mechanical & Acoustic Systems** *(articulated linkages, oscillating/rotating machinery, acoustic resonators, fluid-driven mechanisms)* | `required` when a physical lever, angle, valve, or actuator drives the mechanism | `optional` (when distinct force, torque, or wave paths overlap) | `required` when internal linkages or chambers are enclosed | `optional` (when a meaningful operating or resonance threshold exists) | `optional` (**default muted**) ONLY if the system produces real audible mechanical/acoustic sound (20 Hz–20 kHz in a medium) that aids causal understanding |
| **Fluid, Chemical & Biological Transport Systems** *(multi-chamber circulation, membrane transport, electrochemical cells, metabolic/chemical exchange)* | `optional` (pick organs, compartments, or probes; never conflate unrelated variables on one handle) | `required` whenever two or more opposing or parallel flows coexist | `required` to expose internal topology, membranes, or vessels | `optional` (band target around an equilibrium, reversal, or safe operating zone) | `optional` (**default muted**) ONLY for macroscopic audible phenomena (e.g., valve closure acoustics, fluid turbulence); microscopic molecular/cellular diffusion = `not-applicable` |
| **Field, Wave & Micro/Nanoscale Solid-State Systems** *(electromagnetic fields, optical paths, semiconductor junctions, quantum barriers)* | `required` or `optional` (direct ray-angle, bias-contact, or field-probe manipulation where unconfounded) | `required` whenever distinct carriers, wave modes, or fields overlap | `required` to reveal nested strata, dielectrics, or active junctions | `required` or `optional` when a critical angle, threshold, or phase transition defines the mechanism | `not-applicable` (inherently silent solid-state/optical/electromagnetic physics; never pad decorative beeps) |
| **Large-Scale Continuum, Geological & Orbital Systems** *(atmospheric dynamics, crustal/subsurface processes, orbital mechanics)* | `optional` (spatial probe, cross-section plane, or orbital inspection) | `optional` (only when distinct advection/convection streams exist; pure ballistic/orbital motion = `not-applicable`) | `required` or `optional` depending on whether internal structure drives the phenomenon | `optional` | `not-applicable` in vacuum/orbital domains; `optional` (**default muted**) only for genuine macroscopic acoustic/fluid phenomena |

---

## 2. Direct 3D Manipulation — Mandatory Pointer Lifecycle (Zero Camera Fights)

Whenever `direct3d` is `required` or `optional`, implement the **complete
pointer lifecycle** so dragging a 3D handle never fights `OrbitControls` or
leaves the camera stuck on desktop or touch screens:

1. **Occlusion-Safe Exclusive Pointer Capture**: On `pointerdown`, raycast
   against interactive handles AND opaque occluders so a hidden handle behind
   solid geometry cannot be grabbed accidentally. Filter out transparent outer
   shells. On a valid unobstructed hit, set `controls.enabled = false` and call
   `domElement.setPointerCapture(ev.pointerId)`.
2. **Guaranteed Recovery**: Restore `controls.enabled = true` and release
   pointer capture across ALL four termination paths: `pointerup`,
   `pointercancel`, `lostpointercapture`, and `window.blur`!
3. **Constrained Physical Axis / Plane**: Project pointer rays onto the
   handle's true physical motion axis or plane (linear travel, hinge arc,
   planar ray angle) — never free-drag loosely in arbitrary screen space.
4. **Single Source of Truth**: The 3D handle and its accessible 2D
   slider/keyboard control MUST read and mutate the exact same state variable
   (two-way synced).
5. **No Confounded Handles**: Never drag one visual object to fake an unrelated
   variable (for instance, do not conflate geometry orientation, illumination
   intensity, and time of day on a single handle unless they are physically
   coupled in the modeled law).

---

## 3. Causal Feedback & Invariant Discipline

- **Only animate causally linked properties**: Never change unrelated
  environmental variables when adjusting an internal physical parameter, and
  never freeze opposing internal processes at an equilibrium state where only
  *net* external flux crosses zero!
- **Explicit Invariant Verification**: Document and unit-test at least **one
  invariant quantity** (e.g., conserved mass/charge/energy/angular momentum, or
  an independent baseline rate that remains constant while an orthogonal input
  varies).

---

## 4. Micro-Challenges (Consistent Tolerances, Non-Intrusive UX)

When `challenge` is `required` or `optional`:
- **Consistent Target Band**: Match the UI copy to the exact acceptance logic!
  Never ask the user to hit an exact floating-point zero while accepting a wide
  band — display the exact inclusive band visually on the slider/gauge and
  separate challenge tolerance bands from physical operating-state labels.
- **Never Block the Canvas**: Integrate challenges as a compact pill or subtle
  target band on the live instrument rather than a full-screen quiz modal.
- **Give Active Guidance & Debrief**: Show directional guidance while adjusting
  and a crisp 1-sentence physical explanation once the target band is reached.

---

## 5. Procedural Web Audio Rules (First-Principles Acoustics, Default-Muted)

Apply this 3-part physical acoustics test whenever `audio=auto` (skip all audio
modules when `audio=off`):
1. **Physical Audibility Test**: Does the modeled mechanism generate real
   mechanical or acoustic pressure waves in a physical medium within human
   hearing (`20 Hz – 20 kHz`), AND does hearing that sound (pitch, resonance,
   cadence, attenuation, or phase change) directly strengthen comprehension?
   - If **YES** → mark `audio: optional` and synthesize cleanly with Web Audio
     API (`AudioContext`, zero external audio files, `try/catch` guarded for
     headless browsers).
   - If **NO** (vacuum, pure electromagnetic/quantum/solid-state switching,
     microscopic molecular/cellular diffusion) → mark `audio: not-applicable`
     and omit `<slug>Audio.ts`.
   - If the user explicitly requests **data sonification** for a silent domain,
     disclose it explicitly as `illustrative sonification` rather than real
     physical sound.
2. **Always Default-Muted (`muted: true`)**: Never autoplay sound on page load;
   only produce audio after an explicit user click (such as an audition toggle
   or playable physical actuator), with automatic timeout/stop safety and clear
   level discipline.
3. **Clean Disposal**: Close/suspend `AudioContext` inside `world.dispose()`.
