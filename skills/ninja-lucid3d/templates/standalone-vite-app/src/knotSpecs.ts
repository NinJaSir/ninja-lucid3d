import type { Settings } from './knotTypes';

export const initial: Settings = {
  plastic: false, paused: false, roughness: 0.28, sideLight: false, view: 0,
};

export const STEPS = [
  { id: 's1', text: '暂停旋转，选定观察角度。切换材质时，几何和灯光保持不变。' },
  { id: 's2', text: '纯色塑料只有均匀的表面参数。切回 PBR，观察映在曲面上的亮带。' },
  { id: 's3', text: '调高粗糙度，镜面反射向更多方向分散，高光变宽。微法线改变局部反射方向，轮廓不变。' },
  { id: 's4', text: '换到侧光，观察交叠处。相邻曲面挡住部分环境光，缝隙比外侧暗。' },
];

export const SOURCES = [
  { url: 'https://threejs.org/docs/pages/MeshStandardMaterial.html',
    quote: 'Normal maps do not change the actual shape of the surface, only the lighting.' },
  { url: 'https://threejs.org/docs/pages/MeshPhysicalMaterial.html',
    quote: 'Represents the intensity of the clear coat layer, from `0.0` to `1.0`.' },
];

export const SIMPLIFIED = '参数为示意值。PBR 同时改变导电性、表层反射与微纹理。仅调整滑块可单独观察基底粗糙度。遮蔽由曲面间距和朝向近似。';

export const LIGHTS = {
  top: { position: [4, 6, 4], color: 0xfff2da },
  side: { position: [-6, 1, 2], color: 0xd9edff },
} as const;

export const VIEWS = [
  { name: '正面', pos: [0, 0, 1], target: [0, 0, 0] },
  { name: '斜侧', pos: [1, 0.4, 1], target: [0, 0, 0] },
  { name: '侧面', pos: [1, 0, 0], target: [0, 0, 0] },
  { name: '背面', pos: [0, 0, -1], target: [0, 0, 0] },
  { name: '俯视', pos: [0, 1, 0.01], target: [0, 0, 0] },
] as const;
