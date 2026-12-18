import { FAQS } from '../lib/faq'
import { revealDelay } from '../lib/motion'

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
          {FAQS.map(({ question, answer }, index) => (
            <details key={question} data-reveal style={revealDelay(index * 60)} className="group">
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
              <p className="faq-answer pb-5 pr-10 text-muted text-sm leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>

      </div>
    </section>
  )
}
