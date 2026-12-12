import { useEffect, useRef, useState } from 'react'

const STREAM_URL = 'http://127.0.0.1:9090/metrics/stream'
const MAX_POINTS = 300

type Sample = {
  name: string
  labels: Record<string, string>
  value: number
}

export type Metrics = {
  cpu: number
  ram: number
}

export type History = {
  cpu: number[]
  ram: number[]
}

function pick(samples: Sample[], name: string, cpu?: string) {
  const found = samples.find((s) => s.name === name && s.labels.cpu === cpu)
  return found ? found.value : 0
}

function round1(value: number) {
  return Math.round(value * 10) / 10
}

export function useMetrics() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [history, setHistory] = useState<History>({ cpu: [], ram: [] })
  const [connected, setConnected] = useState(false)
  const lastAdded = useRef(0)

  useEffect(() => {
    const source = new EventSource(STREAM_URL)

    source.onopen = () => setConnected(true)
    source.onerror = () => setConnected(false)
    source.onmessage = (event) => {
      const data = JSON.parse(event.data)
      const samples: Sample[] = data.metrics ?? []
      if (samples.length === 0) return

      const cpu = round1(100 - pick(samples, 'cpu_usage_idle', 'cpu-total'))
      const ram = round1(pick(samples, 'mem_used_percent'))
      setMetrics({ cpu, ram })

      const now = Date.now()
      if (now - lastAdded.current >= 1000) {
        lastAdded.current = now
        setHistory((prev) => ({
          cpu: [...prev.cpu, cpu].slice(-MAX_POINTS),
          ram: [...prev.ram, ram].slice(-MAX_POINTS),
        }))
      }
    }

    return () => source.close()
  }, [])

  return { metrics, history, connected }
}