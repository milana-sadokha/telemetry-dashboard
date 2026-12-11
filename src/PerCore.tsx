const cores = [
  { name: 'Core 1', user: 20, system: 9 },
  { name: 'Core 2', user: 30, system: 12 },
  { name: 'Core 3', user: 40, system: 15 },
  { name: 'Core 4', user: 50, system: 18 },
  { name: 'Core 5', user: 60, system: 21 },
  { name: 'Core 6', user: 70, system: 24 },
  { name: 'Core 7', user: 80, system: 27 },
]

function PerCore() {
  return (
    <section className="card per-core">
      <strong>Per Core (fioletowy: user, różowy: system)</strong>
      {cores.map((core) => (
        <div key={core.name} className="core">
          <span>{core.name}</span>
          <div className="core-bar">
            <div className="core-user" style={{ width: `${core.user}%` }} />
            <div className="core-system" style={{ width: `${core.system}%` }} />
          </div>
          <span>{core.user + core.system}%</span>
        </div>
      ))}
    </section>
  )
}

export default PerCore