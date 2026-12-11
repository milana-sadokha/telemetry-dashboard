import { useState, type MouseEvent } from 'react'

const lines = [
  { name: 'CPU', unit: '%', color: 'var(--cpu)', data: [40, 55, 48, 70, 52, 60, 45, 52] },
  { name: 'RAM', unit: '%', color: 'var(--ram)', data: [58, 59, 59, 60, 60, 61, 60, 60] },
  { name: 'GPU/NPU', unit: '%', color: 'var(--gpu)', data: [20, 35, 28, 45, 30, 38, 25, 30] },
  { name: 'FPS', unit: '', color: 'var(--fps)', data: [25, 27, 26, 28, 24, 26, 27, 26] },
]

const points = lines[0].data.length

function toPoints(data: number[]) {
  return data
    .map((value, i) => `${(i * 300) / (data.length - 1)},${60 - value * 0.6}`)
    .join(' ')
}

function Trend() {
  const [layout, setLayout] = useState('horizontal')
  const [hover, setHover] = useState<number | null>(null)

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - box.left - 78) / (box.width - 120)
    if (ratio < 0 || ratio > 1) {
      setHover(null)
      return
    }
    setHover(Math.round(ratio * (points - 1)))
  }

  const minutesAgo =
    hover === null ? '' : (((points - 1 - hover) * 5) / (points - 1)).toFixed(1).replace('.', ',')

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
          lines.map((line) => (
            <div key={line.name} className="chart-row">
              <div className="chart-label">
                <div className="card-name">{line.name}</div>
                <strong>{line.data[line.data.length - 1]}{line.unit}</strong>
              </div>
              <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="chart">
                <polyline points={toPoints(line.data)} style={{ stroke: line.color }} />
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
              {lines.map((line) => (
                <div key={line.name} style={{ color: line.color }}>
                  {line.name}
                </div>
              ))}
            </div>
            <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="chart tall">
              {lines.map((line) => (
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
          <div
            className="hover-line"
            style={{ left: `calc(78px + (100% - 120px) * ${hover / (points - 1)})` }}
          >
            <div className={hover > points / 2 ? 'tooltip flip' : 'tooltip'}>
              <strong>{hover === points - 1 ? 'teraz' : `${minutesAgo} min temu`}</strong>
              {lines.map((line) => (
                <div key={line.name}>
                  {line.name} {line.data[hover]}{line.unit}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="time-axis">
        <span>5 min temu</span>
        <span>teraz</span>
      </div>
    </section>
  )
}

export default Trend