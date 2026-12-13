type ControlsProps = {
  mode: 'live' | 'demo'
  connected: boolean
  range: number
  onRange: (range: number) => void
  paused: boolean
  onPause: () => void
}

const ranges = [1, 5, 15]

function Controls({ mode, connected, range, onRange, paused, onPause }: ControlsProps) {
  const state = mode === 'demo' ? 'demo' : connected ? 'ok' : 'bad'
  const text = mode === 'demo' ? 'Demo' : connected ? 'Połączono' : 'Rozłączono'

  return (
    <div className="controls">
      <span className="pill">
        <span className={`status ${state}`}>●</span> {text}
      </span>
      <div className="toggle">
        {ranges.map((r) => (
          <button key={r} className={r === range ? 'on' : ''} onClick={() => onRange(r)}>
            {r} min
          </button>
        ))}
      </div>
      <button className="pill" onClick={onPause}>
        {paused ? '▶ Wznów' : '❙❙ Wstrzymaj'}
      </button>
    </div>
  )
}

export default Controls