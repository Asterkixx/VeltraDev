import { revealDelay } from '../lib/motion'

interface Step {
  num: string
  title: string
  description: string
}

const steps: Step[] = [
  {
    num: '01',
    title: 'Diagnóstico',
    description:
      'Revisamos procesos, datos y herramientas. Entregamos hallazgos priorizados por impacto, no una lista de deseos.',
  },
  {
    num: '02',
    title: 'Propuesta',
    description:
      'Alcance, entregables, cronograma y precio. Sabes qué recibes y cuándo, antes de firmar.',
  },
  {
    num: '03',
    title: 'Implementación',
    description:
      'Sprints cortos con entregas reales. Cambiamos el proceso y construimos el sistema que lo sostiene.',
  },
  {
    num: '04',
    title: 'Medición',
    description:
      'Comparamos contra la línea base que levantamos al inicio y documentamos el resultado.',
  },
]

export default function Process() {
  return (
    <section id="proceso" className="bg-surface px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-xs font-medium tracking-widest mb-4">Cómo trabajamos</p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
          Del diagnóstico a la mejora medida
        </h2>
        <p className="text-muted text-base leading-relaxed max-w-xl mb-14">
          Un proceso claro y sin sorpresas. Sabes en qué etapa está tu proyecto y
          qué recibes en cada una.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map(({ num, title, description }, index) => (
            <div key={num} data-reveal style={revealDelay(index * 110)} className="relative">
              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="process-seg hidden lg:block absolute top-5 left-5 -right-10 h-px bg-accent/30"
                />
              )}
              <div className="relative z-10 w-10 h-10 rounded-full border border-border bg-bg flex items-center justify-center font-display font-semibold text-sm text-accent mb-5 transition-colors duration-200 hover:border-accent">
                {num}
              </div>
              <h3 className="font-display font-semibold text-base text-primary mb-2">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
