import Menu  from './Menu'
import Card from './Card'
import Live from './Live'
import Trend from './Trend'
import PerCore from './PerCore'
import CpuTime from './CpuTime'

function App() {
    return (
        <div className="layout">
            <Menu />
            <main>
                <h1>Mój dashboard</h1>
                <p>dane przykładowe</p>
                <div className="cards">
                    <Card name="CPU" value="20%" />
                    <Card name="RAM" value="50%" />
                    <Card name="GPU/NPU" value="80%" />
                    <Card name="FPS" value="60" />
                    <Card name="Temperatura" value="70°C" />
                </div>
                <div className="row">  
                    <Live />
                    <PerCore />
                    <CpuTime />
                    <Trend />
                </div>
            </main>
        </div>
    )
}
export default App