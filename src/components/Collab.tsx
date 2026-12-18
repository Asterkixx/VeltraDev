import { SITE } from '../lib/site'
import { revealDelay } from '../lib/motion'

interface CollabProps {
  /** Marca la necesidad "colaboracion" en el formulario de contacto. */
  onCollaborate: () => void
}

const profiles = [
  'Desarrollo de software',
  'Diseño',
  'Datos y automatización',
  'Ventas y marketing',
]

const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
  'Colaboración — quiero trabajar con Veltra Dev',
)}`

/**
 * Sección para personas que quieren sumarse a proyectos de Veltra Dev.
 * No afirma clientes, resultados ni condiciones cerradas: todo se conversa.
 */
export default function Collab({ onCollaborate }: CollabProps) {
  return (
    <section id="colabora" className="px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-xs font-medium tracking-widest mb-4">Colaboradores</p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
          ¿Te sumas a un proyecto?
        </h2>
        <p className="text-muted text-base leading-relaxed max-w-xl mb-14">
          Veltra Dev trabaja por proyectos con personas que saben hacer su parte y
          quieren resolver problemas reales de empresas. Si te gusta construir con
          criterio, conversemos.
        </p>

        <div className="grid md:grid-cols-2 gap-px bg-border border border-border mb-10">
          <div data-reveal className="bg-surface p-8 sm:p-10">
            <h3 className="font-display font-semibold text-base text-primary mb-5">
              Perfiles que buscamos
            </h3>
            <ul className="space-y-3">
              {profiles.map((profile) => (
                <li key={profile} className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-accent"
                    aria-hidden="true"
                  >
                    <path d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-primary text-sm">{profile}</span>
                </li>
              ))}
            </ul>
            <p className="text-muted text-sm leading-relaxed mt-5">
              ¿Haces algo distinto? Escríbeme igual y lo vemos.
            </p>
          </div>

          <div data-reveal style={revealDelay(90)} className="bg-surface p-8 sm:p-10">
            <h3 className="font-display font-semibold text-base text-primary mb-5">
              Modalidad
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              Por proyecto, medio tiempo o como mejor se ajuste. Se conversa caso a
              caso, según lo que necesites y lo que necesite el proyecto.
            </p>
          </div>
        </div>

        <div data-reveal style={revealDelay(160)} className="flex flex-col sm:flex-row gap-3">
          <a
            href="#contacto"
            onClick={onCollaborate}
            className="btn-shine font-display font-semibold text-sm text-center bg-accent text-bg px-6 py-3 rounded-lg hover:opacity-85 transition-opacity"
          >
            Quiero colaborar
          </a>
          <a
            href={mailto}
            className="font-display font-semibold text-sm text-center border border-border text-primary px-6 py-3 rounded-lg hover:border-accent hover:text-accent transition-colors"
          >
            Escríbeme a {SITE.email}
          </a>
        </div>
      </div>
    </section>
  )
}
