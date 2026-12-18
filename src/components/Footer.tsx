import logo from '../assets/logo.png'
import { SITE, whatsappLink } from '../lib/site'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Áreas', href: '#areas' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Diagnóstico', href: '#diagnostico' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Colabora', href: '#colabora' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border px-8 py-14">
      <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* Marca */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt=""
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
            <span className="font-display font-semibold text-sm">{SITE.name}</span>
          </div>
          <p className="text-muted text-sm leading-relaxed mt-3 max-w-xs">
            Procesos que funcionan, software que los sostiene.
          </p>
        </div>

        {/* Navegación */}
        <div>
          <p className="font-display font-semibold text-xs tracking-widest text-primary mb-3">
            Navegación
          </p>
          <ul className="space-y-2">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-muted text-sm hover:text-accent transition-colors duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <p className="font-display font-semibold text-xs tracking-widest text-primary mb-3">
            Contacto
          </p>
          <ul className="space-y-2">
            <li>
              <a
                href={whatsappLink('Hola, vi la web de Veltra Dev y quiero más información.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted text-sm hover:text-accent transition-colors duration-200"
              >
                WhatsApp
              </a>
            </li>
            {SITE.email && (
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-muted text-sm hover:text-accent transition-colors duration-200"
                >
                  {SITE.email}
                </a>
              </li>
            )}
            <li className="text-muted text-sm">{SITE.location}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
        <p className="text-muted text-xs">
          © {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.
        </p>
        <a
          href="/privacidad.html"
          className="text-muted text-xs hover:text-accent transition-colors duration-200"
        >
          Política de privacidad
        </a>
      </div>
    </footer>
  )
}
