type HardwareProps = {
    cpu: string
    ram: string
    gpu: string
    npu: string
}

function Hardware({ cpu, ram, gpu, npu }: HardwareProps) {
      return (
    <p className="hardware">
      {cpu} • {ram} RAM • GPU: {gpu} • NPU: {npu}
    </p>
  )
}
export default Hardware