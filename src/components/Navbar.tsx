import logo from '../assets/logo.png'

const navLinks = [
  { label: 'Servicios',  href: '#servicios' },
  { label: 'Proyectos',  href: '#proyectos' },
  { label: 'Proceso',    href: '#proceso' },
  { label: 'Contacto',   href: '#contacto' },
]

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/85 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Brand */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Veltra Dev" className="w-8 h-8 object-contain" />
          <span className="font-display font-semibold text-lg tracking-tight">Veltra Dev</span>
        </div>

        {/* Links — ocultos en mobile */}
        <ul className="hidden md:flex gap-8">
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

        {/* CTA */}
        <a
          href="#contacto"
          className="font-display text-xs font-semibold bg-accent text-bg px-5 py-2 rounded-md hover:opacity-85 transition-opacity"
        >
          Hablemos
        </a>
      </div>
    </nav>
  )
}
