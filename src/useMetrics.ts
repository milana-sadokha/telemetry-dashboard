import { useEffect, useRef, useState } from 'react'

const STREAM_URL = 'http://127.0.0.1:9090/metrics/stream'
const MAX_POINTS = 300

type Sample = {
  name: string
  labels: Record<string, string>
  value: number
}

export type Core = {
  name: string
  user: number
  system: number
}

export type Metrics = {
  cpu: number
  ram: number
  ramTotalGb: number
  user: number
  system: number
  cores: Core[]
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

function readCores(samples: Sample[]): Core[] {
  const ids = Array.from(
    new Set(
      samples
        .filter((s) => s.name === 'cpu_usage_user' && s.labels.cpu !== 'cpu-total')
        .map((s) => s.labels.cpu),
    ),
  ).sort((a, b) => Number(a.slice(3)) - Number(b.slice(3)))

  return ids.map((id) => ({
    name: id.replace('cpu', 'CPU '),
    user: round1(pick(samples, 'cpu_usage_user', id)),
    system: round1(pick(samples, 'cpu_usage_system', id)),
  }))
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
      const user = round1(pick(samples, 'cpu_usage_user', 'cpu-total'))
      const system = round1(pick(samples, 'cpu_usage_system', 'cpu-total'))
      const ramTotalGb = Math.round(pick(samples, 'mem_total') / 1e9)
      setMetrics({ cpu, ram, ramTotalGb, user, system, cores: readCores(samples) })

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