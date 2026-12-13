import type { Core } from './useMetrics'

const demoCores: Core[] = [
  { name: 'CPU 0', user: 33, system: 12 },
  { name: 'CPU 1', user: 42, system: 16 },
  { name: 'CPU 2', user: 36, system: 14 },
  { name: 'CPU 3', user: 45, system: 17 },
  { name: 'CPU 4', user: 35, system: 13 },
  { name: 'CPU 5', user: 40, system: 15 },
  { name: 'CPU 6', user: 32, system: 12 },
  { name: 'CPU 7', user: 40, system: 14 },
]

type PerCoreProps = {
  cores: Core[]
}

function PerCore({ cores }: PerCoreProps) {
  const list = cores.length > 0 ? cores : demoCores

  return (
    <section className="card per-core">
      <div className="per-core-header">
        <strong>Per core</strong>
        <div className="legend">
          <span>
            <i className="dot" style={{ background: 'var(--user)' }} />
            user
          </span>
          <span>
            <i className="dot" style={{ background: 'var(--system)' }} />
            system
          </span>
          <span>
            <i className="dot" style={{ background: 'var(--line)' }} />
            idle 
          </span>
        </div>
      </div>

      <div
        className="core-grid"
        style={{ gridTemplateRows: `repeat(${Math.ceil(list.length / 2)}, auto)` }}
      >
        {list.map((core) => (
          <div key={core.name} className="core">
            <span>{core.name}</span>
            <div className="core-bar">
              <div className="core-user" style={{ width: `${core.user}%` }} />
              <div className="core-system" style={{ width: `${core.system}%` }} />
            </div>
            <span>{Math.round(core.user + core.system)}%</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PerCore