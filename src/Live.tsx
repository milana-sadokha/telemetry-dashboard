const rows = [
  { name: 'Temperatura', value: '22°C', percent: 62 },
  { name: 'Częstotliwość', value: '3,47 GHz', percent: 75 },
  { name: 'Pobór mocy', value: '39 W', percent: 65 },
  { name: 'FPS', value: '60', percent: 100 },
]

type LiveProps = {
  live: boolean
}

function Live({ live }: LiveProps) {
  return (
    <section className="card live">
      <strong>Na żywo</strong>
      {rows.map((row) => (
        <div key={row.name}>
          <div className="card-name">{row.name}</div>
          <div className={live ? 'live-value na' : 'live-value'}>{live ? 'N/A' : row.value}</div>
          <div className="bar">
            <div className="bar-fill" style={{ width: live ? '0%' : `${row.percent}%` }} />
          </div>
        </div>
      ))}
      {live && <small className="card-name">Brak czujników na tym komputerze</small>}
    </section>
  )
}

export default Live