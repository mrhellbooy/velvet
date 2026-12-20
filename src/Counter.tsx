import { useEffect, useRef, useState } from 'react'

/**
 * Counter — counts up to `to` when scrolled into view.
 * Renders the final value immediately under prefers-reduced-motion.
 */
export default function Counter({ to, suffix = '', duration = 1500, compact = false }: { to: number; suffix?: string; duration?: number; compact?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return
    }
    let raf = 0
    let started = false
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || started) return
          started = true
          observer.disconnect()
          const t0 = performance.now()
          const tick = (now: number) => {
            const p = Math.min(1, (now - t0) / duration)
            const eased = 1 - Math.pow(1 - p, 3)
            setValue(Math.round(to * eased))
            if (p < 1) raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
        })
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => { observer.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])

  const display = compact && value >= 1000
    ? `${(value / 1000).toFixed(1).replace(/\.0$/, '')}K`
    : value.toLocaleString('en-US')

  return (
    <span ref={ref} className="counter">
      {display}
      {suffix && <em className="counter-suffix">{suffix}</em>}
    </span>
  )
}
