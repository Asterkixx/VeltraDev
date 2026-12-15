interface Project {
  title: string
  description: string
  tags: string[]
  color: string // color del placeholder
}

const projects: Project[] = [
  {
    title: 'Plataforma de gestión logística',
    description:
      'Sistema web para el seguimiento en tiempo real de envíos y coordinación de flotas para una empresa de transporte regional.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    color: '#0D7A6B',
  },
  {
    title: 'App de pagos móviles',
    description:
      'Aplicación multiplataforma para pagos P2P con integración a pasarelas locales y autenticación biométrica.',
    tags: ['React Native', 'TypeScript', 'Firebase'],
    color: '#00D4C8',
  },
  {
    title: 'Dashboard de analítica',
    description:
      'Panel de control con visualización de datos en tiempo real para una startup de retail con más de 50k usuarios.',
    tags: ['Vue.js', 'Python', 'Chart.js'],
    color: '#0A5C6B',
  },
  {
    title: 'E-commerce B2B',
    description:
      'Tienda online con catálogo dinámico, precios por cliente y módulo de pedidos para una distribuidora industrial.',
    tags: ['Next.js', 'Prisma', 'Stripe'],
    color: '#0D7A6B',
  },
  {
    title: 'Automatización con IA',
    description:
      'Pipeline de procesamiento de documentos con OCR y clasificación automática usando modelos de lenguaje.',
    tags: ['Python', 'OpenAI', 'FastAPI'],
    color: '#00D4C8',
  },
  {
    title: 'Portal de salud digital',
    description:
      'Plataforma de telemedicina con agendamiento, videollamadas y gestión de historias clínicas.',
    tags: ['React', 'WebRTC', 'AWS'],
    color: '#0A5C6B',
  },
]

// Placeholder SVG con la V de Veltra
function ProjectPlaceholder({ color }: { color: string }) {
  return (
    <div
      className="w-full h-48 flex items-center justify-center"
      style={{ background: `linear-gradient(135deg, #0E1A22 0%, ${color}33 100%)` }}
    >
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <polygon points="8,8 24,40 40,8 32,8 24,28 16,8" fill={color} opacity="0.5" />
        <polygon points="16,8 24,24 32,8 28,8 24,20 20,8" fill={color} opacity="0.9" />
      </svg>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="px-8 py-24">
      <div className="max-w-6xl mx-auto">

        <p className="text-accent text-xs font-medium tracking-widest mb-4">Lo que hemos construido</p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
          Proyectos destacados
        </h2>
        <p className="text-muted text-base leading-relaxed max-w-xl mb-14">
          Soluciones reales para industrias reales. Cada proyecto parte de un problema concreto y termina en producción.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {projects.map(({ title, description, tags, color }) => (
            <div
              key={title}
              className="group bg-surface hover:bg-[#111e28] transition-colors duration-200 flex flex-col"
            >
              {/* Imagen / placeholder */}
              <div className="overflow-hidden">
                <div className="group-hover:scale-105 transition-transform duration-300">
                  <ProjectPlaceholder color={color} />
                </div>
              </div>

              {/* Contenido */}
              <div className="p-7 flex flex-col flex-1">
                <h3 className="font-display font-semibold text-base text-primary mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-muted text-sm leading-relaxed flex-1 mb-5">
                  {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-accent border border-accent/20 bg-accent/5 px-2.5 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
