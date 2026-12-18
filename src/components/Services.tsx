import { revealDelay, trackGlow } from '../lib/motion'

interface Service {
  title: string
  description: string
  icon: React.ReactNode
}

interface ServiceGroup {
  id: string
  title: string
  description: string
  services: Service[]
}

const iconClass = 'w-6 h-6 text-accent'

const groups: ServiceGroup[] = [
  {
    id: 'consultoria',
    title: 'Consultoría y auditoría',
    description: 'Entendemos cómo operas antes de proponer tecnología.',
    services: [
      {
        title: 'Diagnóstico y auditoría de procesos',
        description:
          'Mapeamos tus procesos actuales, identificamos cuellos de botella y priorizamos las mejoras por impacto económico.',
        icon: (
          <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className={iconClass}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        ),
      },
      {
        title: 'Digitalización y madurez digital',
        description:
          'Evaluamos qué tan digitalizada está tu operación y trazamos el plan para pasar del Excel y el WhatsApp a sistemas que no dependen de nadie.',
        icon: (
          <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className={iconClass}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
          </svg>
        ),
      },
      {
        title: 'Mejora continua, Lean y calidad',
        description:
          'Reducimos tiempos de ciclo y desperdicios con herramientas Lean, y dejamos indicadores y estándares para que la mejora se sostenga.',
        icon: (
          <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className={iconClass}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'software',
    title: 'Software y automatización',
    description: 'Construimos lo que el diagnóstico recomienda.',
    services: [
      {
        title: 'Aplicaciones web a medida',
        description:
          'Plataformas que reemplazan el Excel compartido: formularios, base de datos y reportes en un solo lugar.',
        icon: (
          <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className={iconClass}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
          </svg>
        ),
      },
      {
        title: 'Automatización de reportes y flujos',
        description:
          'Reportes que se generan solos, alertas automáticas e integraciones entre las herramientas que ya usas.',
        icon: (
          <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className={iconClass}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
        ),
      },
      {
        title: 'Tableros de indicadores',
        description:
          'Los números de tu operación en un panel en tiempo real, con metas y responsables por indicador.',
        icon: (
          <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className={iconClass}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
          </svg>
        ),
      },
    ],
  },
]

export default function Services() {
  return (
    <section id="servicios" className="px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-xs font-medium tracking-widest mb-4">Qué hacemos</p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
          Del diagnóstico al sistema que lo resuelve
        </h2>
        <p className="text-muted text-base leading-relaxed max-w-xl mb-14">
          Cubrimos las dos mitades del problema: entender qué está fallando y
          construir lo que lo arregla. Sin pasar de un proveedor a otro.
        </p>

        {groups.map((group) => (
          <div key={group.id} className="mb-16 last:mb-0">
            <div className="mb-6">
              <h3 className="font-display font-semibold text-xl tracking-tight text-primary">
                {group.title}
              </h3>
              <p className="text-muted text-sm mt-1">{group.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
              {group.services.map(({ title, description, icon }, index) => (
                <div
                  key={title}
                  data-reveal
                  style={revealDelay(index * 70)}
                  onPointerMove={trackGlow}
                  className="glow-card bg-surface hover:bg-[var(--color-surface-hover)] transition-colors duration-200 p-9"
                >
                  <div className="w-10 h-10 flex items-center justify-center mb-5">{icon}</div>
                  <h4 className="font-display font-semibold text-base text-primary mb-2">{title}</h4>
                  <p className="text-muted text-sm leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
