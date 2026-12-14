function series(base: number, amp: number, seed: number, n = 40): number[] {
    return Array.from({ length: n }, (_, i) => {
        const wave = Math.sin(i / 3 + seed) + 0.5 * Math.sin(i * 0.9 + seed * 2)
        return Math.round((base + amp * wave) * 10) / 10
    })
}

export const demoCpu = series(52, 12, 1)
export const demoRam = series(60, 2, 2)
export const demoGpu = series(30, 8, 3)
export const demoFps = series(26, 3, 4)
export const last = (data: number[]) => data[data.length - 1]