# Blueprint: 15 MW Offshore Direct-Drive Wind Turbine

## Central Guiding Question
> **How does a 236-meter offshore turbine turn invisible ocean wind into 15 MW of grid electricity — and survive hurricane gusts without tearing itself apart?**

## Axis A — Native 360° World
- **World**: Endless open North Sea horizon with procedural Gerstner-summed
  ocean wave shader (whitecap foam crests + Fresnel sky reflection), distant
  array of 8 neighbor wind turbines receding into marine mist, an offshore
  service vessel, and dynamic atmospheric sky (clear breeze, overcast squall,
  golden swell, night aviation-beacon inspection).
- **Anti-Boilerplate Ban**: Zero indoor walls, zero floor plinths. The turbine
  stands on a yellow marine-coated semi-submersible spar/transition piece rising
  directly out of animated sea water.

## Axis B — Solid CAD Cutaways & Kinematics
1. **Airfoil Rotor Blades (×3)** — Twisted tapered aerodynamic profiles with
   independent root pitch bearings (`0°` power capture → `86°` storm feather).
2. **Spinner & Pitch Hub** — Cutaway nose cone exposing hydraulic/electric pitch
   actuators locked to the rotating shaft.
3. **Direct-Drive Ring Generator** — 48 radial permanent-magnet poles sweeping
   past a copper-wound stator ring (zero gearbox) inside a double-walled nacelle
   cutaway.
4. **Yaw Ring & Slewing Drives** — Nacelle rotates smoothly into shifting wind
   azimuth.
5. **Tower & Semi-Submersible Transition** — Internal power cables, ladder deck,
   and submerged ballast columns.

## Axis C — Physical Optics
- Satin fiberglass-epoxy blade coating (`roughness: 0.36`, subtle leading-edge
  erosion tape and red tip hazard stripes).
- Brushed marine yellow steel (`roughness: 0.44`) with waterline salt-spray
  patina; rich copper stator windings (`metalness: 0.92`) and dark neodymium
  magnet segments.

## Axis D — Equations & Critical Regimes
- Aerodynamic power `P = 0.5 · ρ · A · v³ · C_p(λ, β)` capped at `15.0 MW` via
  active blade-pitch control above rated wind (`10.5 m/s`), subject to the
  Betz limit (`C_p,max = 16/27 ≈ 0.593`).
- **Four Regimes**: Cut-in (`3.5 m/s`), Rated Power (`10.5 m/s`), High Wind
  Pitch-Regulated (`18 m/s`), and Storm Cut-Out Feather (`28 m/s`, blades pitch
  edge-on to wind and rotor brakes to safe idle).
- **Flow Visualization**: Helical wingtip vortices + decelerated expanded Betz
  wake streamlines (hidden cleanly during deep explode).
