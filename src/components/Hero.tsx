import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <section className="relative flex items-center px-8 pt-24 pb-10 min-h-svh sm:pt-28 md:min-h-screen md:pt-32 md:pb-20 overflow-hidden">

      {/* Fondo animado: dos auroras lentas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="hero-aurora hero-aurora-1" />
        <div className="hero-aurora hero-aurora-2" />
      </div>

      <div className="relative max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 md:gap-20 items-center">

        {/* Text */}
        <div>
          <div className="fade-up flex items-center gap-2 text-accent text-xs font-medium tracking-widest mb-6">
            <span className="w-6 h-px bg-accent inline-block" />
            Ingeniería industrial + desarrollo de software
          </div>

          <h1 className="fade-up delay-1 font-display font-bold text-4xl lg:text-6xl leading-tight tracking-tight mb-6">
            Diagnosticamos tus procesos y{' '}
            <em className="not-italic text-accent underline decoration-accent/35 decoration-4 underline-offset-[0.14em]">
              construimos el sistema
            </em>{' '}
            que los hace funcionar.
          </h1>

          <p className="fade-up delay-2 text-muted text-lg leading-relaxed max-w-md mb-10">
            Auditoría de procesos, digitalización y software a medida. Un solo
            proveedor, desde el diagnóstico hasta producción.
          </p>

          <div className="fade-up delay-3 flex items-center gap-6 flex-wrap">
            <a
              href="#diagnostico"
              className="btn-shine font-display font-semibold bg-accent text-bg px-7 py-3 rounded-lg hover:opacity-85 transition-opacity"
            >
              Agendar diagnóstico
            </a>
            <a
              href="#servicios"
              className="group inline-flex items-center gap-1.5 text-primary text-sm border-b border-border pb-px hover:text-accent hover:border-accent transition-colors"
            >
              Ver servicios
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Logo visual — en móvil va después del texto para que el CTA quede visible */}
        <div className="fade-up delay-2 hidden md:flex justify-center items-center md:order-last">
          <div className="relative flex items-center justify-center w-full max-w-[220px] sm:max-w-[340px] md:max-w-[460px] lg:max-w-[700px] aspect-square">
            {/* Glow ring */}
            <div
              className="hero-halo absolute inset-[-30px] rounded-full"
              style={{
                background: 'radial-gradient(circle at center, var(--aurora-1) 0%, transparent 60%)',
              }}
            />
            {/* React 18 no reconoce `fetchPriority`: el atributo va en
                minúsculas para llegar al DOM sin advertencias. */}
            <img
              src={logo}
              alt="Veltra Dev"
              width={700}
              height={700}
              {...{ fetchpriority: 'high' }}
              decoding="async"
              className="relative z-10 w-full h-full object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
