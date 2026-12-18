import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

/**
 * Clave compartida con el script inline de `index.html`.
 * Debe coincidir exactamente o el tema parpadea en cada carga.
 */
const STORAGE_KEY = 'veltra-theme'

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    // almacenamiento bloqueado (modo privado, políticas del navegador)
    return null
  }
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const stored = readStoredTheme()
  if (stored) return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // sin persistencia: el tema sigue funcionando durante la sesión
    }
  }, [theme])

  const toggleTheme = () => {
    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduceMotion) {
      root.classList.add('theme-anim')
      window.setTimeout(() => root.classList.remove('theme-anim'), 260)
    }
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }

  return { theme, toggleTheme }
}
