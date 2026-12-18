import { AGENDA_LINK, SITE, whatsappLink } from '../lib/site'
import { revealDelay } from '../lib/motion'

const points = [
  {
    title: 'Qué revisamos',
    description: 'Procesos, datos y las herramientas que ya usas.',
  },
  {
    title: 'Qué te llevas',
    description: 'Informe de una página con hallazgos y prioridades.',
  },
  {
    title: 'Cuándo',
    description: 'Agendamos en menos de 48 horas.',
  },
]

// Si no hay agenda configurada, el CTA principal cae en WhatsApp y el
// secundario lleva al formulario, para no dejar enlaces muertos.
const secondary = SITE.agendaUrl
  ? {
      href: whatsappLink('Hola, quiero el diagnóstico express de Veltra Dev.'),
      label: 'Prefiero WhatsApp',
      external: true,
    }
  : { href: '#contacto', label: 'Enviar un mensaje', external: false }

export default function Diagnostico() {
  return (
    <section id="diagnostico" className="px-8 py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div data-reveal>
          <p className="text-accent text-xs font-medium tracking-widest mb-4">Empieza aquí</p>
          <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
            Diagnóstico express, sin costo
          </h2>
          <p className="text-muted text-base leading-relaxed max-w-md">
            30 minutos por videollamada. Revisamos tu operación y sales con tres
            hallazgos concretos y un plan de acción a 90 días. Sin compromiso y
            sin presentación de ventas.
          </p>
        </div>

        <div
          data-reveal
          style={revealDelay(110)}
          className="relative bg-surface border border-border p-8 sm:p-10 overflow-hidden"
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[420px] h-[160px] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at top, var(--glow-accent) 0%, transparent 70%)',
            }}
          />

          <ul className="relative space-y-5 mb-8">
            {points.map(({ title, description }) => (
              <li key={title} className="flex gap-3">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-accent"
                  aria-hidden="true"
                >
                  <path d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <div>
                  <p className="font-display font-semibold text-sm text-primary">{title}</p>
                  <p className="text-muted text-sm leading-relaxed">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="relative flex flex-col sm:flex-row gap-3">
            <a
              href={AGENDA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine font-display font-semibold text-sm text-center bg-accent text-bg px-6 py-3 rounded-lg hover:opacity-85 transition-opacity"
            >
              Agendar diagnóstico
            </a>
            <a
              href={secondary.href}
              {...(secondary.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="font-display font-semibold text-sm text-center border border-border text-primary px-6 py-3 rounded-lg hover:border-accent hover:text-accent transition-colors"
            >
              {secondary.label}
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
