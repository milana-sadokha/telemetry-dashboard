type CardProps = {
    name: string
    value: string
    data?: number[]
    color?: string
}

function toPoints(data: number[]) {
    const min = Math.min(...data)
    const max = Math.max(...data)
    const span = Math.max(max - min, 5)
    return data
      .map((v, i) => `${(i * 300) / (data.length - 1)},${32 - ((v - min) / span) * 28}`)
      .join(' ')
}

function Card({ name, value, data, color = 'var(--accent)' }: CardProps) {
    const id = `spark-${name.replace(/\W/g, '')}`
    const na = value === 'N/A' || !data || data.length < 2

    return (
        <section className="card">
            <div className="card-name">{name}</div>
            <div className={value === 'N/A' ? 'card-value na' : 'card-value'}>{value}</div>
            <svg viewBox="0 0 300 36" preserveAspectRatio="none" className="spark">
                <defs>
                    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" style={{ stopColor: color, stopOpacity: 0.3 }} />
                        <stop offset="1" style={{ stopColor: color, stopOpacity: 0 }} />
                    </linearGradient>
                </defs>
                {na ? (
                    <line className="baseline" x1="0" y1="34" x2="300" y2="34" />
                ) : (
                    <>
                        <polygon points={`${toPoints(data)} 300,36 0,36`} fill={`url(#${id})`} />
                        <polyline points={toPoints(data)} style={{ stroke: color }} />
                    </>
                )}
            </svg>
        </section>
    )
}

export default Card