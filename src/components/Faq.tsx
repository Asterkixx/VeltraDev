interface Faq {
  question: string
  answer: string
}

const faqs: Faq[] = [
  {
    question: '¿Cuánto cuesta un proyecto?',
    answer:
      'El diagnóstico inicial de 30 minutos no tiene costo. Después de eso recibes un alcance cerrado con precio fijo antes de empezar: no cobro por hora ni por reuniones. Si el proyecto es grande, se puede dividir en etapas para que pagues contra entregables.',
  },
  {
    question: '¿Cuánto tarda?',
    answer:
      'El informe del diagnóstico sale en 72 horas hábiles. Un proyecto de digitalización típico toma entre 4 y 12 semanas según el alcance, con entregas cada dos semanas para que veas avances reales y no una presentación al final.',
  },
  {
    question: '¿Trabajas de forma remota?',
    answer:
      'Sí. Trabajo en remoto con empresas de Colombia y Latinoamérica: las reuniones son por videollamada y todo se documenta en línea. Si tu operación necesita presencia en planta para el diagnóstico, se coordina una visita.',
  },
  {
    question: '¿Necesito tener todo definido antes de empezar?',
    answer:
      'No. Justamente el diagnóstico sirve para eso: entender el proceso, los datos y las herramientas antes de decidir qué construir. Puedes llegar solo con el problema —«todo vive en Excel y se nos pierden los pedidos»— y de ahí salimos.',
  },
  {
    question: '¿Puedo contratar solo el diagnóstico o solo el software?',
    answer:
      'Sí. Los servicios son independientes: puedes quedarte con el informe y ejecutarlo con tu equipo, o contratar el desarrollo si ya tienes el diagnóstico hecho. No hay paquete obligatorio.',
  },
  {
    question: '¿Firmamos contrato? ¿Quién queda con el código?',
    answer:
      'Sí: antes de empezar firmamos un acuerdo con alcance, entregables, cronograma y forma de pago, y firmo confidencialidad si la necesitas. El código, los datos y la documentación quedan a tu nombre, así que no dependes de mí para operar el sistema.',
  },
]

export default function Faq() {
  return (
    <section id="preguntas" className="bg-surface px-8 py-24">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 lg:gap-20">

        <div>
          <p className="text-accent text-xs font-medium tracking-widest mb-4">Antes de escribir</p>
          <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
            Preguntas que suelen hacer
          </h2>
          <p className="text-muted text-base leading-relaxed max-w-sm">
            Lo que casi todos preguntan antes de la primera llamada. Si tu duda
            no está aquí, escríbela y la respondo sin compromiso.
          </p>
          <a
            href="#contacto"
            className="inline-block mt-6 text-accent text-sm font-medium border-b border-accent/40 pb-px hover:border-accent transition-colors"
          >
            Hacer una pregunta
          </a>
        </div>

        <div className="border-y border-border divide-y divide-border">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-display font-semibold text-base text-primary group-open:text-accent transition-colors">
                  {question}
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 pr-10 text-muted text-sm leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>

      </div>
    </section>
  )
}
