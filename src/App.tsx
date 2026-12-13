import { useState } from 'react'
import { useMetrics } from './useMetrics'
import Menu from './Menu'
import Card from './Card'
import Live from './Live'
import Trend from './Trend'
import PerCore from './PerCore'
import CpuTime from './CpuTime'
import Hardware from './Hardware'


function App() {
  const [theme, setTheme] = useState('light')
  const { metrics, history, connected } = useMetrics()
  const cpuText = metrics ? `${Math.round(metrics.cpu)}%` : '52%'
  const ramText = metrics ? `${Math.round(metrics.ram)}%` : '60%'

    function chooseTheme(next: string) {
    setTheme(next)
    document.documentElement.dataset.theme = next
  }

  return (
    <div className="layout">
      <Menu theme={theme} onChange={chooseTheme} />
      <main>
        <h1>Mój dashboard</h1>
        <p>{connected ? 'dane na żywo' : 'dane przykładowe'}</p>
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
        <div className="cards">
          <Card name="CPU" value={cpuText} />
          <Card name="RAM" value={ramText} />
          <Card name="GPU/NPU" value={connected ? 'N/A' : '30%'} />
          <Card name="FPS" value={connected ? 'N/A' : '26,2'} />
        </div>
        <div className="row">
          <Trend cpu={history.cpu} ram={history.ram} live={connected} />
          <Live live={connected} />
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