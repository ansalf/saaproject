import { useEffect, useRef } from 'react'

/** A rolling field of dots, drawn once per size. Its owner moves it with transforms. */
export default function DotWave({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const draw = () => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      const ctx = canvas.getContext('2d')
      ctx.scale(ratio, ratio)
      ctx.fillStyle = '#fff'
      const rows = 34
      for (let row = 0; row < rows; row++) {
        const near = row / rows // 0 is the far edge
        const gap = 7 + near * 9
        for (let x = (row % 2) * (gap / 2); x < width; x += gap) {
          const u = x / width
          const swell = Math.sin(u * 9 + near * 2.6) * 0.5 + Math.sin(u * 4.2 - near * 3.4) * 0.5
          const y = height * (0.3 + near * 0.55) - swell * height * 0.2
          // brightest on the crests, gone towards every edge
          ctx.globalAlpha = Math.max(0, (0.24 + swell * 0.4) * Math.sin(u * Math.PI) * Math.sin((near * 0.9 + 0.1) * Math.PI))
          ctx.beginPath()
          ctx.arc(x, y, 0.6 + near * 0.9, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
