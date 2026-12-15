interface Service {
  title: string
  description: string
  icon: React.ReactNode
}

const services: Service[] = [
  {
    title: 'Desarrollo web',
    description:
      'Plataformas y aplicaciones web de alto rendimiento con las tecnologías más actuales del ecosistema.',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className="w-6 h-6 text-accent">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    title: 'Apps móviles',
    description:
      'Aplicaciones nativas y multiplataforma diseñadas para dar una experiencia de usuario que retiene y convierte.',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className="w-6 h-6 text-accent">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    title: 'Integraciones y APIs',
    description:
      'Conectamos tus sistemas existentes con nuevas plataformas. Automatización de flujos y arquitecturas de microservicios.',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className="w-6 h-6 text-accent">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    ),
  },
  {
    title: 'Diseño de producto',
    description:
      'UI/UX centrado en el usuario real. Wireframes, prototipos y sistemas de diseño que escalan con tu producto.',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className="w-6 h-6 text-accent">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
      </svg>
    ),
  },
  {
    title: 'IA aplicada',
    description:
      'Incorporamos modelos de lenguaje y visión en tus flujos de trabajo para automatizar decisiones y aumentar la productividad.',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className="w-6 h-6 text-accent">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Soporte y mantenimiento',
    description:
      'SLA garantizado, monitoreo 24/7 y ciclos de mejora continua para que tu plataforma nunca se quede atrás.',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" className="w-6 h-6 text-accent">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="servicios" className="px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-xs font-medium tracking-widest mb-4">Qué hacemos</p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
          Soluciones de software completas
        </h2>
        <p className="text-muted text-base leading-relaxed max-w-xl mb-14">
          Cubrimos todo el ciclo de desarrollo: desde la arquitectura hasta el soporte post-lanzamiento.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {services.map(({ title, description, icon }) => (
            <div
              key={title}
              className="bg-surface hover:bg-[#111e28] transition-colors duration-200 p-9"
            >
              <div className="w-10 h-10 flex items-center justify-center mb-5">{icon}</div>
              <h3 className="font-display font-semibold text-base text-primary mb-2">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
