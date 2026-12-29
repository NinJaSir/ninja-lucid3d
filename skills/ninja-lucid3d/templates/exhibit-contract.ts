import type * as T from 'three'

export type LightingMoodId = 'morning' | 'midday' | 'goldenHour' | 'nightTest'

export interface CinemaSubsystemSpec<TPartId extends string = string> {
  id: TPartId
  index: number
  name: string
  enName: string
  /** Verb-first plain explanation of what this subsystem actively does. */
  role: string
  materialSummary: string
  explodeOffset: [number, number, number]
  calloutLocal: [number, number, number]
}

export interface WorkingCycleStep<
  TPartId extends string = string,
  TMode extends string = string,
  TCam extends string = string,
> {
  id: string
  index: number
  shortTitle: string
  title: string
  /** Causal 1-2 sentence explanation following from the previous step. */
  caption: string
  activeParts: TPartId[]
  recommendedMode: TMode
  recommendedCamera: TCam
  cutaway: boolean
}

export interface VerifiedSource {
  id: string
  title: string
  publisher: string
  url: string
  /** Verbatim short quote from the source supporting numbers or mechanisms. */
  quote: string
}

export interface CinemaCameraPreset<TCam extends string = string> {
  id: TCam
  label: string
  shortLabel: string
  lensMm: number
  fov: number
  description: string
  position: [number, number, number]
  target: [number, number, number]
}

export interface LightingMoodSpec {
  id: LightingMoodId
  label: string
  sunDir: [number, number, number]
  sunColor: string
  sunIntensity: number
  skyColor: string
  groundColor: string
  hemiIntensity: number
  bayLampIntensity: number
  fogColor: string
  fogDensity: number
  exposure: number
  envIntensity: number
  godRayOpacity: number
  controlRoomGlow: number
}

export interface CinemaDebugBridge<TState> {
  setState: (patch: Partial<TState>) => void
  snapCamera: () => void
  getStats: () => {
    triangles: number
    calls: number
    textures: number
    geometries: number
  }
}

export interface CinemaWaterUniforms {
  uTime: { value: number }
  uReflectMap: { value: T.Texture | null }
  uReflectMatrix: { value: T.Matrix4 }
  uSunDir: { value: T.Vector3 }
  uSunColor: { value: T.Color }
}
