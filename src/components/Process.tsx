interface Step {
  num: string
  title: string
  description: string
}

const steps: Step[] = [
  {
    num: '01',
    title: 'Descubrimiento',
    description: 'Entendemos tu negocio, usuarios y objetivos antes de escribir una sola línea de código.',
  },
  {
    num: '02',
    title: 'Arquitectura',
    description: 'Diseñamos la solución técnica más apropiada: stack, infraestructura y plan de entrega.',
  },
  {
    num: '03',
    title: 'Desarrollo',
    description: 'Sprints cortos con entregas reales. Feedback frecuente para iterar rápido y con precisión.',
  },
  {
    num: '04',
    title: 'Lanzamiento',
    description: 'Despliegue, monitoreo y soporte. Tu producto en producción, estable y listo para escalar.',
  },
]

export default function Process() {
  return (
    <section id="proceso" className="bg-surface px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-xs font-medium tracking-widest mb-4">Cómo trabajamos</p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
          De la idea al lanzamiento
        </h2>
        <p className="text-muted text-base leading-relaxed max-w-xl mb-14">
          Un proceso claro y sin sorpresas. Sabrás exactamente en qué etapa está tu proyecto en cada momento.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map(({ num, title, description }) => (
            <div key={num}>
              <div className="w-10 h-10 rounded-full border border-border bg-bg flex items-center justify-center font-display font-semibold text-sm text-accent mb-5">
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
