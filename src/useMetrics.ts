import { useEffect, useState } from 'react'

const STREAM_URL = 'http://127.0.0.1:9090/metrics/stream'

type Sample = {
  name: string
  labels: Record<string, string>
  value: number
}

export type Metrics = {
  cpu: number
  ram: number
}

function pick(samples: Sample[], name: string, cpu?: string) {
  const found = samples.find((s) => s.name === name && s.labels.cpu === cpu)
  return found ? found.value : 0
}

export function useMetrics() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const source = new EventSource(STREAM_URL)

    source.onopen = () => setConnected(true)
    source.onerror = () => setConnected(false)
    source.onmessage = (event) => {
      const data = JSON.parse(event.data)
      const samples: Sample[] = data.metrics ?? []
      if (samples.length === 0) return

      setMetrics({
        cpu: 100 - pick(samples, 'cpu_usage_idle', 'cpu-total'),
        ram: pick(samples, 'mem_used_percent'),
      })
    }

    return () => source.close()
  }, [])

  return { metrics, connected }
}