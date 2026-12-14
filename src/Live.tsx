const rows = [
  { name: 'Temperature', value: '22°C', percent: 62 },
  { name: 'Frequency', value: '3.47 GHz', percent: 75 },
  { name: 'Power draw', value: '39 W', percent: 65 },
]

type LiveProps = {
  live: boolean
}

function Live({ live }: LiveProps) {
  return (
    <section className="card live">
      <strong>Sensors</strong>
      {rows.map((row) => (
        <div key={row.name}>
          <div className="card-name">{row.name}</div>
          <div className={live ? 'live-value na' : 'live-value'}>{live ? 'N/A' : row.value}</div>
          <div className="bar">
            <div className="bar-fill" style={{ width: live ? '0%' : `${row.percent}%` }} />
          </div>
        </div>
      ))}
      {live && <small className="card-name">No sensors on this computer</small>}
    </section>
  )
}

export default Live