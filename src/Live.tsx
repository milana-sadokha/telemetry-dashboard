const rows = [
    { name: 'Temperature', value: '22°C', percent: 62 },
    { name: 'Częstotliwość', value: '3,47 GHz', percent: 75 },
    { name: 'Pobór mocy', value: '39 W', percent: 65 },
    { name: 'FPS', value: '60', percent: 100 },
]

function Live() {
    return (
        <section className="card live">
            <strong> Na żywo</strong>
            {rows.map((row) => (
                <div key={row.name}>
                    <div className="card-name">{row.name}</div>
                    <div className="live-value">{row.value}</div>
                    <div className="bar">
                        <div className="bar-fill" style={{ width: `${row.percent}%` }} />
                    </div>
                </div>
            ))}
        </section>
    )
}

export default Live