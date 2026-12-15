import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-8 pt-32 pb-20 overflow-hidden">

      {/* Glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 55% at 72% 40%, rgba(0,212,200,0.07) 0%, transparent 70%),
            radial-gradient(ellipse 40% 35% at 25% 65%, rgba(13,122,107,0.06) 0%, transparent 65%)
          `,
        }}
      />

      <div className="relative max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-20 items-center">

        {/* Text */}
        <div>
          <div className="fade-up flex items-center gap-2 text-accent text-xs font-medium tracking-widest mb-6">
            <span className="w-6 h-px bg-accent inline-block" />
            Software a medida
          </div>

          <h1 className="fade-up delay-1 font-display font-bold text-5xl lg:text-6xl leading-tight tracking-tight mb-6">
            Construimos el software que tu negocio{' '}
            <em className="not-italic text-accent">necesita avanzar.</em>
          </h1>

          <p className="fade-up delay-2 text-muted text-lg leading-relaxed max-w-md mb-10">
            Desarrollo web, aplicaciones y sistemas a medida. Desde la idea hasta
            producción, con equipos que entienden tu industria.
          </p>

          <div className="fade-up delay-3 flex items-center gap-6 flex-wrap">
            <a
              href="#contacto"
              className="font-display font-semibold bg-accent text-bg px-7 py-3 rounded-lg hover:opacity-85 transition-opacity"
            >
              Empezar proyecto
            </a>
            <a
              href="#servicios"
              className="text-primary text-sm border-b border-border pb-px hover:text-accent hover:border-accent transition-colors"
            >
              Ver servicios
            </a>
          </div>
        </div>

        {/* Logo visual */}
        <div className="fade-up delay-2 flex justify-center items-center order-first md:order-last">
          <div className="relative flex items-center justify-center w-[420px] h-[420px]">
            {/* Glow ring */}
            <div
              className="absolute inset-[-30px] rounded-full"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(0,212,200,0.15) 0%, transparent 70%)',
              }}
            />
            <img
              src={logo}
              alt="Veltra Dev"
              className="relative z-10 w-full h-full object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
