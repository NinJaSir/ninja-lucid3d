# Blueprint: James Webb Space Telescope (Sun–Earth L2)

## Central Guiding Question
> **How does a 6.5-meter gold mirror unfold inside deep space and stay at −233 °C while facing the blazing Sun?**

## Axis A — Native 360° World
- **World**: Deep-space cosmos at the Sun–Earth L2 Lagrange point (~1.5 million
  km beyond Earth) — high-dynamic-range starfield dome, intense directional
  solar glare on the hot side, distant crescent Earth and Moon aligned along the
  anti-sunward axis, and pitch-black cryogenic void on the telescope's cold side.
- **Anti-Boilerplate Ban**: Zero floor, zero gravity cues, zero ambient wash
  destroying the dramatic hot-side vs cold-side lighting contrast.

## Axis B — Origami Deployment & Optical Train
1. **18-Segment Primary Mirror** — Hexagonal gold-coated beryllium segments on
   backplane hexapod actuators; two 3-segment side wings hinge smoothly from
   stowed launch configuration to parabolic deployment.
2. **Tripod Secondary Mirror** — Unfolds forward to catch converging starlight
   and bounce it into the Aft Optics Subsystem (AOS) baffle.
3. **Five-Layer Kapton Sunshield** — Tennis-court-sized kite membranes separated
   by deliberate vacuum gaps so heat cannot conduct across layers.
4. **Spacecraft Bus & Solar Array** — Warm-side star trackers, reaction wheels,
   high-gain dish, and deployed solar wing.
5. **ISIM Cryogenic Instrument Module** — Behind the primary mirror, housing
   NIRCam/MIRI infrared detectors and radiator louvers.

## Axis C — Physical Optics
- Vapor-deposited 24k gold mirror finish (`metalness: 0.98`, `roughness: 0.14`)
  tuned to reflect faint near- and mid-infrared starlight.
- Crinkled aluminized/silicon-coated Kapton sunshield foil (warm rose-pink
  sun-facing Layer 1 transitioning to cool metallic silver on Layer 5) using
  anisotropic tension-wrinkle normal maps.

## Axis D — Equations & Critical Thermal Gradient
- Stefan–Boltzmann radiative attenuation across 5 vacuum-separated layers:
  Layer 1 absorbs solar flux at **`~358 K` (+85 °C)** while Layer 5 radiates to
  deep space at **`~40 K` (−233 °C)** — an estimated ~10⁶× passive thermal flux
  reduction.
- Interactive controls: **Origami Deployment (`0% → 100%`)**, **Optical Ray
  Trace** (starlight → primary → secondary → AOS), and **Thermal Field Overlay**
  visually contrasting the glowing hot sun-side against the frozen blue cold-side.
