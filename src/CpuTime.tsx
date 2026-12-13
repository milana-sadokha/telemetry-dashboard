const R = 40
const LENGTH = 2 * Math.PI * R

type CpuTimeProps = {
  total: number
  user: number
  system: number
}

function CpuTime({ total, user, system }: CpuTimeProps) {
  const idle = Math.max(0, Math.round((100 - total) * 10) / 10)

  const parts = [
    { name: 'user', value: user, color: 'var(--user)' },
    { name: 'system', value: system, color: 'var(--system)' },
    { name: 'idle', value: idle, color: 'var(--line)' },
  ]

  let used = 0

  return (
    <section className="card cputime">
      <strong>Czas CPU</strong>
      <svg viewBox="0 0 100 100" className="donut">
        {parts.map((part) => {
          const offset = (LENGTH * used) / 100
          used += part.value
          return (
            <circle
              key={part.name}
              r={R}
              cx="50"
              cy="50"
              fill="none"
              stroke={part.color}
              strokeWidth="12"
              strokeDasharray={`${(LENGTH * part.value) / 100} ${LENGTH}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 50 50)"
            />
          )
        })}
        <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="bold" fill="var(--text)">
          {Math.round(total)}%
        </text>
      </svg>
      {parts.map((part) => (
        <div key={part.name} className="legend-row">
          <span className="legend-name">
            <i className="dot" style={{ background: part.color }} />
            {part.name}
          </span>
          <strong>{Math.round(part.value)}%</strong>
        </div>
      ))}
    </section>
  )
}

export default CpuTime