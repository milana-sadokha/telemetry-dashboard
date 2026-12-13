import { useState, type MouseEvent } from 'react'

const demoCpu = [40, 55, 48, 70, 52, 60, 45, 52]
const demoRam = [58, 59, 59, 60, 60, 61, 60, 60]
const demoGpu = [20, 35, 28, 45, 30, 38, 25, 30]
const demoFps = [25, 27, 26, 28, 24, 26, 27, 26]

type TrendProps = {
  cpu: number[]
  ram: number[]
  live: boolean
  range: number
}

function toPoints(data: number[]) {
  return data
    .map((value, i) => `${(i * 300) / (data.length - 1)},${60 - value * 0.6}`)
    .join(' ')
}

function Trend({ cpu, ram, live, range }: TrendProps) {
  const [layout, setLayout] = useState('horizontal')
  const [hover, setHover] = useState<number | null>(null)

  const lines = [
    { name: 'CPU', unit: '%', color: 'var(--cpu)', data: cpu.length > 1 ? cpu : demoCpu, na: false },
    { name: 'RAM', unit: '%', color: 'var(--ram)', data: ram.length > 1 ? ram : demoRam, na: false },
    { name: 'GPU/NPU', unit: '%', color: 'var(--gpu)', data: demoGpu, na: live },
    { name: 'FPS', unit: '', color: 'var(--fps)', data: demoFps, na: live },
  ]
  const drawn = lines.filter((line) => !line.na)

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - box.left - 78) / (box.width - 120)
    if (ratio < 0 || ratio > 1) {
      setHover(null)
      return
    }
    setHover(ratio)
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

      <div className="chart-area" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        {layout === 'horizontal' ? (
          lines.map((line, i) => (
            <div key={line.name} className="chart-row">
              <div className="chart-label">
                <div className="card-name">{line.name}</div>
                <strong className={line.na ? 'na' : ''}>
                  {line.na ? 'N/A' : `${Math.round(line.data[line.data.length - 1])}${line.unit}`}
                </strong>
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
                    <polygon
                      points={`${toPoints(line.data)} 300,60 0,60`}
                      fill={`url(#fill-${i})`}
                    />
                    <polyline points={toPoints(line.data)} style={{ stroke: line.color }} />
                  </>
                )}
              </svg>
              <div className="scale">
                <span>100{line.unit}</span>
                <span>0{line.unit}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="chart-row">
            <div className="chart-label">
              {drawn.map((line) => (
                <div key={line.name} style={{ color: line.color }}>
                  {line.name}
                </div>
              ))}
            </div>
            <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="chart tall">
              {drawn.map((line) => (
                <polyline key={line.name} points={toPoints(line.data)} style={{ stroke: line.color }} />
              ))}
            </svg>
            <div className="scale">
              <span>100</span>
              <span>0</span>
            </div>
          </div>
        )}

        {hover !== null && (
          <div className="hover-line" style={{ left: `calc(78px + (100% - 120px) * ${hover})` }}>
            <div className={hover > 0.5 ? 'tooltip flip' : 'tooltip'}>
              <strong>{hover > 0.98 ? 'teraz' : `${minutesAgo} min temu`}</strong>
              {lines.map((line) => (
                <div key={line.name}>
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

      <div className="time-axis">
        <span>{range} min temu</span>
        <span>teraz</span>
      </div>
    </section>
  )
}

export default Trend