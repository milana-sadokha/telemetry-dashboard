import { useState, type MouseEvent } from 'react'

const demoCpu = [40, 55, 48, 70, 52, 60, 45, 52]
const demoRam = [58, 59, 59, 60, 60, 61, 60, 60]
const demoGpu = [20, 35, 28, 45, 30, 38, 25, 30]
const demoFps = [25, 27, 26, 28, 24, 26, 27, 26]

const LABEL = 78 
const SCALE = 42

type TrendProps = {
  cpu: number[]
  ram: number[]
  live: boolean
  range: number
}

function toPath(data: number[], max: number) {
  const pts: [number, number][] = data.map((v, i) => [
    (i * 300) / (data.length - 1),
    60 - Math.min(Math.max(v / max, 0), 1) * 60,
  ])
  return pts.reduce<string>((path, [x,y], i) => {
    if (i === 0) return `M${x},${y}`
    const [px, py] = pts[i -1]
    const mx = (px + x) / 2
    return `${path} C${mx},${py} ${mx},${y} ${x},${y}`
  }, '')
}

function Trend({ cpu, ram, live, range }: TrendProps) {
  const [layout, setLayout] = useState('horizontal')
  const [hover, setHover] = useState<number | null>(null)

  const lines = [
    { name: 'CPU', unit: '%', max: 100, color: 'var(--cpu)', data: cpu.length > 1 ? cpu : demoCpu, na: false },
    { name: 'RAM', unit: '%', max: 100, color: 'var(--ram)', data: ram.length > 1 ? ram : demoRam, na: false },
    { name: 'GPU/NPU', unit: '%', max: 100, color: 'var(--gpu)', data: demoGpu, na: live },
    { name: 'FPS', unit: '', max: 60, color: 'var(--fps)', data: demoFps, na: live },
  ]

  const left = layout === 'vertical' ? 0 : LABEL

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - box.left - 78) / (box.width - 120)
    if (ratio < 0 || ratio > 1) {
      setHover(null)
      return
    }
    setHover(ratio)
  }

  function last(line: (typeof lines)[number]) {
    return line.na ? 'N/A' : `${Math.round(line.data[line.data.length - 1])}${line.unit}`
  }

  const minutesAgo = hover === null ? '' : ((1 - hover) * range).toFixed(1).replace('.', ',')

  return (
    <section className="card trend">
      <div className="trend-header">
        <strong>Trend</strong>
        <div className="toggle">
          <button
            className={layout === 'horizontal' ? 'on' : ''}
            onClick={() => setLayout('horizontal')}
          >
            Poziomo
          </button>
          <button
            className={layout === 'vertical' ? 'on' : ''}
            onClick={() => setLayout('vertical')}
          >
            Pionowo
          </button>
        </div>
      </div>

      {layout === 'vertical' && (
        <div className="legend">
          {lines.map((line) => (
            <span key={line.name} className={line.na ? 'na' : ''}>
              <i className="dot" style={{ background: line.color }} />
              {line.name} <strong>{last(line)}</strong>
            </span>
          ))}
        </div>
      )}

      <div className="chart-area" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        {layout === 'horizontal' ? (
          lines.map((line, i) => (
            <div key={line.name} className="chart-row">
              <div className="chart-label">
                <div className="card-name">{line.name}</div>
                <strong className={line.na ? 'na' : ''}>{last(line)}</strong>
              </div>
              <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="chart">
                <defs>
                  <linearGradient id={`fill-${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: line.color, stopOpacity: 0.3 }} />
                    <stop offset="1" style={{ stopColor: line.color, stopOpacity: 0 }} />
                  </linearGradient>
                </defs>
                {line.na ? (
                  <line className="baseline" x1="0" y1="58" x2="300" y2="58" />
                ) : (
                  <>
                    <path
                      className="area"
                      d={`${toPath(line.data, line.max)} L300,60 L0,60 Z`}
                      fill={`url(#fill-${i})`}
                    />
                    <path
                      className="line"
                      d={toPath(line.data, line.max)}
                      style={{ stroke: line.color }}
                    />
                  </>
                )}
              </svg>
              <div className="scale">
                <span>
                  {line.max}
                  {line.unit}
                </span>
                <span>0{line.unit}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="chart-row">
            <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="chart tall">
              <defs>
                {lines.map((line, i) => (
                  <linearGradient key={line.name} id={`vfill-${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: line.color, stopOpacity: 0.2 }} />
                    <stop offset="1" style={{ stopColor: line.color, stopOpacity: 0 }} />
                  </linearGradient>
                ))}
              </defs>
              {[1, 30, 59].map((y) => (
                <line key={y} className="grid" x1="0" y1={y} x2="300" y2={y} />
              ))}
              {lines.map((line, i) =>
                line.na ? null : (
                  <g key={line.name}>
                    <path
                      className="area"
                      d={`${toPath(line.data, line.max)} L300,60 L0,60 Z`}
                      fill={`url(#vfill-${i})`}
                    />
                    <path
                      className="line"
                      d={toPath(line.data, line.max)}
                      style={{ stroke: line.color }}
                    />
                  </g>
                ),
              )}
            </svg>
            <div className="scale">
              <span>100%</span>
              <span>50%</span>
              <span>0%</span>
            </div>
          </div>
        )}

        {hover !== null && (
          <div
            className="hover-line"
            style={{ left: `calc(${left}px + (100% - ${left + SCALE}px) * ${hover})` }}
          >
            <div className={hover > 0.5 ? 'tooltip flip' : 'tooltip'}>
              <strong>{hover > 0.98 ? 'teraz' : `${minutesAgo} min temu`}</strong>
              {lines.map((line) => (
                <div key={line.name}>
                  <i className="dot" style={{ background: line.color }} />
                  {line.name}{' '}
                  {line.na
                    ? 'N/A'
                    : `${Math.round(line.data[Math.round(hover * (line.data.length - 1))])}${line.unit}`}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {layout === 'vertical' && !live && (
        <small className="note">FPS jest przeskalowane: 100% na osi to 60 klatek na sekundę.</small>
      )}

      <div className="time-axis" style={{ paddingLeft: left }}>
        <span>{range} min temu</span>
        <span>teraz</span>
      </div>
    </section>
  )
}

export default Trend