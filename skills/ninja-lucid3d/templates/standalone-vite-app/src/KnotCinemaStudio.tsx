import { SIMPLIFIED, SOURCES, STEPS, VIEWS } from './knotSpecs';
import type { Settings } from './knotTypes';

type Props = { state: Settings; change: (patch: Partial<Settings>) => void };

export default function KnotCinemaStudio({ state, change }: Props) {
  const { plastic, paused, roughness, sideLight, view } = state;
  return <>
    <header>
      <small>NINJA LUCID3D　/　4.5.0</small>
      <h1>表面与光</h1>
      <p>拖动旋转，观察曲面上的高光。</p>
    </header>
    <details>
      <summary>原理与依据</summary>
      <ol>{STEPS.map(step => <li key={step.id}>{step.text}</li>)}</ol>
      <p>{SIMPLIFIED}</p>
      {SOURCES.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
        {source.url.split('/').pop()?.split('.')[0]} ↗
      </a>)}
    </details>
    <footer>
      <button className="compare" aria-label="对比：纯色塑料 vs Lucid3D PBR"
        aria-pressed={plastic} onClick={() => change({ plastic: !plastic })}>
        <span className={!plastic ? 'active' : ''}>Lucid3D PBR</span>
        <span className={plastic ? 'active' : ''}>纯色塑料</span>
      </button>
      <div className="tools">
        <button onClick={() => change({ paused: !paused })}>{paused ? '继续' : '暂停'}</button>
        <button onClick={() => change({ sideLight: !sideLight })}>{sideLight ? '换顶光' : '换侧光'}</button>
        <select aria-label="观察角度" value={view} onChange={e => change({ view: Number(e.target.value) })}>
          {VIEWS.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
        </select>
        <label>粗糙度
          <input type="range" min="0.08" max="0.85" step="0.01" value={roughness}
            onChange={e => change({ roughness: Number(e.target.value) })} />
          <output>{roughness.toFixed(2)}</output>
        </label>
      </div>
    </footer>
  </>;
}
