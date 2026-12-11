const lines = [
  { name: 'CPU', unit: '%', color: 'var(--cpu)', data: [40, 55, 48, 70, 52, 60, 45, 52] },
  { name: 'RAM', unit: '%', color: 'var(--ram)', data: [58, 59, 59, 60, 60, 61, 60, 60] },
  { name: 'GPU/NPU', unit: '%', color: 'var(--gpu)', data: [20, 35, 28, 45, 30, 38, 25, 30] },
  { name: 'FPS', unit: '', color: 'var(--fps)', data: [25, 27, 26, 28, 24, 26, 27, 26] },
]

function toPoints(data: number[]) {
    return data
        .map((value, i) => `${(i * 300) / (data.length - 1)},${60 - value * 0.6}`)
        .join(' ')
}

function Trend() {
    return (
        <section className="card trend">
            <strong>Trend</strong>
            {lines.map((line) => (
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
))}
            <div className="time-axis">
                <span>5 min temu</span>
                <span>teraz</span>
            </div>
        </section>
    )
}

export default Trend