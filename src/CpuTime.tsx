const parts = [
    { name: 'user', value: 38, color: 'var(--user)' },
    { name: 'system', value: 14, color: 'var(--system)' },
    { name: 'idle', value: 48, color: 'var(--line)' },
]

const R = 40
const LENGTH = 2 * Math.PI * R

function CpuTime() {
    let used = 0
    return (
    <section className="card cputime">
        <strong> Czas CPU</strong>
        <svg viewBox="0 0 100 100" className="donut">
            {parts.map((part) => {
                const offset = LENGTH * used / 100
                used += part.value
                return (
                    <circle
                        key={part.name}
                        r={R}
                        cx="50"
                        cy="50"
                        fill="none"
                        stroke={part.color}
                        strokeWidth="10"
                        strokeDasharray={`${LENGTH * part.value / 100} ${LENGTH}`}
                        strokeDashoffset={offset}
                        transform="rotate(-90 50 50)"
                    />
                )
            })}
            <text x="50" y="55" textAnchor="middle" fontSize="14" fontWeight="bold">
                43%
            </text>
        </svg>
    {parts.map((part) => (
        <div key={part.name} className="legend-row">
            <span>{part.name}</span>
            <strong>{part.value}%</strong>
        </div>
    ))}
    </section>
    )
}

export default CpuTime  