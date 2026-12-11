import { useState } from 'react'
import Menu from './Menu'
import Card from './Card'
import Live from './Live'
import Trend from './Trend'
import PerCore from './PerCore'
import CpuTime from './CpuTime'

function App() {
  const [theme, setTheme] = useState('light')

    function chooseTheme(next: string) {
    setTheme(next)
    document.documentElement.dataset.theme = next
  }

  return (
    <div className="layout">
      <Menu theme={theme} onChange={chooseTheme} />
      <main>
        <h1>Mój dashboard</h1>
        <p>dane przykładowe</p>
        <div className="cards">
          <Card name="CPU" value="52%" />
          <Card name="RAM" value="60%" />
          <Card name="GPU/NPU" value="30%" />
          <Card name="FPS" value="26,2" />
        </div>
        <div className="row">
          <Trend />
          <Live />
        </div>
        <div className="row">
          <PerCore />
          <CpuTime />
        </div>
      </main>
    </div>
  )
}

export default App