import type { CSSProperties, PointerEvent } from 'react'

/** Retraso escalonado para el revelado al hacer scroll (`data-reveal`). */
export const revealDelay = (ms: number): CSSProperties =>
  ({ '--reveal-delay': `${ms}ms` }) as CSSProperties

/** Actualiza las variables `--mx/--my` de una tarjeta con brillo. */
export function trackGlow(event: PointerEvent<HTMLElement>) {
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  element.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  element.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
