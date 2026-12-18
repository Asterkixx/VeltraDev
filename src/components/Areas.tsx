import { revealDelay, trackGlow } from '../lib/motion'

interface Area {
  title: string
  description: string
}

/**
 * Sectores donde se repite el mismo problema: el proceso vive en hojas de
 * cálculo, correo y WhatsApp. Ajustar a las áreas reales.
 * No afirmar clientes, proyectos entregados ni métricas.
 */
const areas: Area[] = [
  {
    title: 'Logística y transporte',
    description:
      'Envíos, flotas y trazabilidad que hoy dependen de hojas de cálculo y llamadas para saber dónde está cada cosa.',
  },
  {
    title: 'Retail y distribución',
    description:
      'Inventario, pedidos y precios por cliente que no cuadran entre tres archivos distintos.',
  },
  {
    title: 'Manufactura y producción',
    description:
      'Órdenes de producción, control de calidad y mantenimiento con registros en papel que nadie consulta.',
  },
  {
    title: 'Servicios profesionales',
    description:
      'Agenda, expedientes y facturación repartidos entre el correo y el WhatsApp de cada persona.',
  },
  {
    title: 'Salud y bienestar',
    description:
      'Agendamiento, historias y recordatorios que dependen por completo de una sola persona.',
  },
  {
    title: 'Operaciones internas',
    description:
      'Aprobaciones, reportes y seguimiento de tareas que se pierden en el chat y se reconstruyen a mano.',
  },
]

export default function Areas() {
  return (
    <section id="areas" className="px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-xs font-medium tracking-widest mb-4">Dónde trabajamos</p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
          Áreas de trabajo
        </h2>
        <p className="text-muted text-base leading-relaxed max-w-xl mb-14">
          Trabajamos en operaciones donde el proceso todavía depende de hojas de
          cálculo, correo y WhatsApp. Estos son los sectores donde ese problema
          se repite.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {areas.map(({ title, description }, index) => (
            <div
              key={title}
              data-reveal
              style={revealDelay(index * 70)}
              onPointerMove={trackGlow}
              className="glow-card bg-surface hover:bg-[var(--color-surface-hover)] transition-colors duration-200 p-9"
            >
              <span className="font-display text-xs font-medium text-accent tracking-widest">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display font-semibold text-base text-primary mt-3 mb-2">
                {title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
