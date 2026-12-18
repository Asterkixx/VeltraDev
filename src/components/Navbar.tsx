import { useEffect, useState } from 'react'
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

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/85 backdrop-blur-md border-b border-border">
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
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="text-sm text-muted hover:text-accent transition-colors duration-200"
              >
                {label}
              </a>
            </li>
          ))}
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
            className="hidden sm:inline-block font-display text-xs font-semibold bg-accent text-bg px-5 py-2 rounded-md hover:opacity-85 transition-opacity"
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
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm text-muted hover:text-accent transition-colors duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-5">
            <a
              href="#diagnostico"
              onClick={() => setOpen(false)}
              className="block text-center font-display text-sm font-semibold bg-accent text-bg px-5 py-3 rounded-md hover:opacity-85 transition-opacity"
            >
              Diagnóstico gratis
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
