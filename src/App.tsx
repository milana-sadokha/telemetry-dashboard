import { useState } from 'react'
import { useMetrics, type History, type Metrics } from './useMetrics'
import { demoCpu, demoRam, demoGpu, demoFps, last } from './demoData'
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

  const cpuText = metrics ? `${Math.round(metrics.cpu)}%` : `${Math.round(last(demoCpu))}%`
  const ramText = metrics ? `${Math.round(metrics.ram)}%` : `${Math.round(last(demoRam))}%`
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
            <h1>Dashboard</h1>
            {metrics ? (
              <Hardware
                cpu={`${metrics.cores.length} threads`}
                ram={`${metrics.ramTotalGb} GB`}
                gpu="N/A"
                npu="N/A"
              />
            ) : (
              <Hardware cpu="Intel® Core™ i5-9300H • 4C/8T" ram="8 GB" gpu="detected" npu="none" />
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
          <Card name="GPU/NPU" value={live ? 'N/A' : `${Math.round(last(demoGpu))}%`} data={demoGpu} color="var(--gpu)" />
          <Card name="FPS" value={live ? 'N/A' : last(demoFps).toFixed(1)} data={demoFps} color="var(--fps)" />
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
          <CpuTime
            total={metrics ? metrics.cpu : Math.round(last(demoCpu))}
            user={metrics ? metrics.user : Math.round(last(demoCpu) * 0.73)}
            system={metrics ? metrics.system : Math.round(last(demoCpu) * 0.27)}
          />
        </div>
      </main>
    </div>
  )
}

export default App