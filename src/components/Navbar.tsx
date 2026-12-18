import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.png'
import { useTheme } from '../hooks/useTheme'
import { SITE } from '../lib/site'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Áreas', href: '#areas' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Colabora', href: '#colabora' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  // Estado del navbar, barra de progreso de lectura y enlace activo.
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 12)

      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
      }

      // La sección activa es la que está justo debajo del navbar. Entre
      // Proceso y Colabora hay secciones sin enlace (Diagnóstico, Preguntas):
      // ahí no se resalta ninguno.
      let current = ''
      for (const { href } of navLinks) {
        const section = document.getElementById(href.slice(1))
        if (!section) continue
        const rect = section.getBoundingClientRect()
        if (rect.top <= 120 && rect.bottom > 120) {
          current = href.slice(1)
          break
        }
      }
      if (max > 0 && y >= max - 2) {
        current = navLinks[navLinks.length - 1].href.slice(1)
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? 'bg-bg/95 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.35)]'
          : 'bg-bg/85 shadow-none'
      }`}
    >
      {/* Barra de progreso de lectura */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent will-change-transform"
      />

      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-5 sm:px-8 py-4">

        {/* Brand */}
        <div className="flex items-center gap-2 shrink-0">
          <img
            src={logo}
            alt=""
            width={32}
            height={32}
            className="w-8 h-8 object-contain"
          />
          <span className="font-display font-semibold text-lg tracking-tight">{SITE.name}</span>
        </div>

        {/* Links — desktop */}
        <ul className="hidden md:flex gap-5 lg:gap-8">
          {navLinks.map(({ label, href }) => {
            const isActive = active === href.slice(1)
            return (
              <li key={href}>
                <a
                  href={href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative text-sm transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-px after:origin-center after:bg-accent after:transition-transform after:duration-300 ${
                    isActive
                      ? 'text-accent after:scale-x-100'
                      : 'text-muted hover:text-accent after:scale-x-0'
                  }`}
                >
                  {label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Acciones: tema + CTA + menú móvil */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Tema oscuro"
            aria-pressed={theme === 'dark'}
            className="p-1 rounded-md text-muted hover:text-accent transition-colors duration-200"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {theme === 'dark' ? (
                // Sol: el tema activo es oscuro, se ofrece pasar a claro
                <path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              ) : (
                // Luna: el tema activo es claro, se ofrece pasar a oscuro
                <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              )}
            </svg>
          </button>

          <a
            href="#diagnostico"
            className="btn-shine hidden sm:inline-block font-display text-xs font-semibold bg-accent text-bg px-5 py-2 rounded-md hover:opacity-85 transition-opacity"
          >
            Diagnóstico gratis
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls={open ? 'menu-movil' : undefined}
            className="md:hidden -mr-1 p-1 text-primary hover:text-accent transition-colors"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Panel móvil */}
      {open && (
        <div id="menu-movil" className="md:hidden border-t border-border bg-bg">
          <ul className="px-5 py-2">
            {navLinks.map(({ label, href }) => {
              const isActive = active === href.slice(1)
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block py-3 text-sm transition-colors duration-200 ${
                      isActive ? 'text-accent font-medium' : 'text-muted hover:text-accent'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="px-5 pb-5">
            <a
              href="#diagnostico"
              onClick={() => setOpen(false)}
              className="btn-shine block text-center font-display text-sm font-semibold bg-accent text-bg px-5 py-3 rounded-md hover:opacity-85 transition-opacity"
            >
              Diagnóstico gratis
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
