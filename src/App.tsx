import { useState } from 'react'
import { useMetrics, type History, type Metrics } from './useMetrics'
import Menu from './Menu'
import Card from './Card'
import Live from './Live'
import Trend from './Trend'
import PerCore from './PerCore'
import CpuTime from './CpuTime'
import Hardware from './Hardware'
import Controls from './Controls'

type Mode = 'live' | 'demo'
type Snapshot = { metrics: Metrics | null; history: History }

const empty: Snapshot = { metrics: null, history: { cpu: [], ram: [] } }

const demoCpu = [40, 55, 48, 70, 52, 60, 45, 52]
const demoRam = [58, 59, 59, 60, 60, 61, 60, 60]
const demoGpu = [20, 35, 28, 45, 30, 38, 25, 30]
const demoFps = [25, 27, 26, 28, 24, 26, 27, 26]

function App() {
  const [theme, setTheme] = useState('light')
  const [mode, setMode] = useState<Mode>('live')
  const [range, setRange] = useState(5)
  const [frozen, setFrozen] = useState<Snapshot | null>(null)
  const stream = useMetrics()

  const live = mode === 'live' && stream.connected
  const current: Snapshot = live
    ? { metrics: stream.metrics, history: stream.history }
    : empty
  const shown = frozen ?? current
  const { metrics, history } = shown

  const cpuText = metrics ? `${Math.round(metrics.cpu)}%` : '52%'
  const ramText = metrics ? `${Math.round(metrics.ram)}%` : '60%'
  const sparkCpu = history.cpu.length > 1 ? history.cpu.slice(-60) : demoCpu
  const sparkRam = history.ram.length > 1 ? history.ram.slice(-60) : demoRam

  function chooseTheme(next: string) {
    setTheme(next)
    document.documentElement.dataset.theme = next
  }

  function chooseMode(next: Mode) {
    setMode(next)
    setFrozen(null)
  }

  function togglePause() {
    setFrozen(frozen ? null : current)
  }

  return (
    <div className="layout">
      <Menu theme={theme} onChange={chooseTheme} mode={mode} onMode={chooseMode} />
      <main>
        <div className="topbar">
          <div>
            <h1>Mój dashboard</h1>
            {metrics ? (
              <Hardware
                cpu={`${metrics.cores.length} wątków`}
                ram={`${metrics.ramTotalGb} GB`}
                gpu="N/A"
                npu="N/A"
              />
            ) : (
              <Hardware cpu="Intel® Core™ i5-9300H • 4C/8T" ram="8 GB" gpu="wykryty" npu="brak" />
            )}
          </div>
          <Controls
            mode={mode}
            connected={stream.connected}
            range={range}
            onRange={setRange}
            paused={frozen !== null}
            onPause={togglePause}
          />
        </div>

        <div className="cards">
          <Card name="CPU" value={cpuText} data={sparkCpu} color="var(--cpu)" />
          <Card name="RAM" value={ramText} data={sparkRam} color="var(--ram)" />
          <Card name="GPU/NPU" value={live ? 'N/A' : '30%'} data={demoGpu} color="var(--gpu)" />
          <Card name="FPS" value={live ? 'N/A' : '26,2'} data={demoFps} color="var(--fps)" />
        </div>

        <div className="row">
          <Trend
            cpu={history.cpu.slice(-range * 60)}
            ram={history.ram.slice(-range * 60)}
            live={live}
            range={range}
          />
          <Live live={live} />
        </div>

        <div className="row">
          <PerCore cores={metrics ? metrics.cores : []} />
          <CpuTime user={metrics ? metrics.user : 38} system={metrics ? metrics.system : 14} />
        </div>
      </main>
    </div>
  )
}

export default App