import { useEffect, useRef, useState } from 'react'
import { revealDelay } from '../lib/motion'

interface Stat {
  /** Texto final: es lo que queda en el HTML pre-renderizado. */
  value: string
  label: string
  /** Si se define, el número cuenta desde 0 al entrar en pantalla. */
  countTo?: number
  suffix?: string
}

const stats: Stat[] = [
  { value: '72 h', label: 'Diagnóstico inicial', countTo: 72, suffix: ' h' },
  { value: '2 en 1', label: 'Procesos y software' },
  { value: '90 días', label: 'Plan de acción incluido', countTo: 90, suffix: ' días' },
]

function StatValue({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null)
  const [display, setDisplay] = useState(stat.value)
  const { countTo, suffix = '' } = stat

  useEffect(() => {
    if (countTo === undefined) return

    const element = ref.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!element || reduceMotion || typeof IntersectionObserver === 'undefined') return

    // El HTML inicial muestra el valor final; cuando hay JS y aún no se ve,
    // arranca en 0 y cuenta al entrar en pantalla.
    setDisplay(`0${suffix}`)
    let frame = 0

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          observer.disconnect()

          const duration = 1200
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplay(`${Math.round(countTo * eased)}${suffix}`)
            if (progress < 1) frame = requestAnimationFrame(tick)
          }
          frame = requestAnimationFrame(tick)
        })
      },
      { threshold: 0.4 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [countTo, suffix])

  return (
    <div
      ref={ref}
      className="font-display font-bold text-4xl lg:text-5xl text-accent tracking-tight leading-none"
    >
      {display}
    </div>
  )
}

export default function Stats() {
  return (
    <div className="border-t border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 px-8 py-10">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            data-reveal
            style={revealDelay(i * 90)}
            className={`text-center py-6 md:py-0 md:px-8 ${
              i > 0 ? 'border-t md:border-t-0 md:border-l border-border' : ''
            }`}
          >
            <StatValue stat={stat} />
            <div className="text-muted text-sm mt-2">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
