import { useEffect, useRef, useState, type FormEvent } from 'react'
import { NEEDS, isValidEmail, validateContact, type ContactPayload, type Need } from '../lib/contact'
import { whatsappLink } from '../lib/site'
import Turnstile from './Turnstile'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const EMPTY_FORM: ContactPayload = {
  name: '',
  email: '',
  company: '',
  need: 'diagnostico',
  message: '',
  website: '',
}

const fieldClass =
  'w-full bg-bg border border-border rounded-lg px-4 py-3 text-sm text-primary placeholder-muted outline-none focus:border-accent transition-colors font-body'
const labelClass = 'block text-xs font-medium text-muted mb-1.5'

export default function Contact({ preset }: { preset?: { need: Need; at: number } | null }) {
  const [form, setForm] = useState<ContactPayload>(EMPTY_FORM)
  const [errors, setErrors] = useState<string[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [turnstileToken, setTurnstileToken] = useState('')
  const successRef = useRef<HTMLDivElement>(null)

  // Preselecciona la necesidad cuando se llega desde "Quiero colaborar".
  useEffect(() => {
    if (preset) setForm((current) => ({ ...current, need: preset.need }))
  }, [preset])

  // Al enviarse, el botón desaparece: movemos el foco al mensaje de éxito
  // para que el lector de pantalla no se quede huérfano.
  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const update = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validation = validateContact(form)
    if (validation.length > 0) {
      setErrors(validation)
      setStatus('error')
      return
    }

    setErrors([])
    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, turnstileToken }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        errors?: string[]
      }

      if (!response.ok) {
        setErrors(data.errors?.length ? data.errors : [data.error ?? 'No pudimos enviar el mensaje.'])
        setStatus('error')
        return
      }

      setForm(EMPTY_FORM)
      setStatus('success')
    } catch {
      setErrors(['No pudimos enviar el mensaje. Intenta de nuevo o escríbenos por WhatsApp.'])
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <div
          data-reveal
          className="relative bg-surface border border-border p-8 sm:p-12 lg:p-16 overflow-hidden"
        >

          {/* Glow top */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at top, var(--glow-accent) 0%, transparent 70%)',
            }}
          />

          <div className="relative max-w-xl mx-auto text-center">
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4">
              ¿Tienes un proceso que no funciona?
            </h2>
            <p className="text-muted text-base">
              Cuéntanos qué está pasando. Respondemos en menos de 24 horas hábiles
              con una primera lectura del problema.
            </p>
          </div>

          {status === 'success' ? (
            <div
              ref={successRef}
              tabIndex={-1}
              className="relative max-w-xl mx-auto mt-10 text-center"
              aria-live="polite"
            >
              <div
                className="check-pop mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent"
                aria-hidden="true"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </div>
              <p className="text-accent font-display font-semibold text-lg">
                Recibimos tu mensaje. Te escribimos en menos de 24 horas hábiles.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative max-w-xl mx-auto mt-10"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>Nombre</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Tu nombre"
                    className={fieldClass}
                    aria-invalid={errors.length > 0 && form.name.trim().length < 2}
                    aria-describedby={errors.length ? 'contact-errors' : undefined}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClass}>Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="tu@correo.com"
                    className={fieldClass}
                    aria-invalid={errors.length > 0 && !isValidEmail(form.email)}
                    aria-describedby={errors.length ? 'contact-errors' : undefined}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <label htmlFor="contact-company" className={labelClass}>Empresa (opcional)</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={(e) => update('company', e.target.value)}
                    placeholder="Nombre de tu empresa"
                    className={fieldClass}
                    aria-describedby={errors.length ? 'contact-errors' : undefined}
                  />
                </div>
                <div>
                  <label htmlFor="contact-need" className={labelClass}>Necesidad</label>
                  <select
                    id="contact-need"
                    name="need"
                    value={form.need}
                    onChange={(e) => update('need', e.target.value as Need)}
                    className={fieldClass}
                    aria-describedby={errors.length ? 'contact-errors' : undefined}
                  >
                    {NEEDS.map(({ value, label }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className={labelClass}>Mensaje</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Qué proceso te está costando tiempo o dinero hoy"
                  className={`${fieldClass} resize-none`}
                  aria-invalid={errors.length > 0 && form.message.trim().length < 10}
                  aria-describedby={errors.length ? 'contact-errors' : undefined}
                />
              </div>

              {/* Honeypot: invisible para personas, tentador para bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">No completar</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => update('website', e.target.value)}
                />
              </div>

              <Turnstile onToken={setTurnstileToken} />

              {errors.length > 0 && (
                <ul
                  id="contact-errors"
                  role="alert"
                  className="mt-5 space-y-1 text-sm text-red-600 dark:text-red-400"
                >
                  {errors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-shine inline-flex items-center justify-center font-display font-semibold text-sm bg-accent text-bg px-7 py-3 rounded-lg hover:opacity-85 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <svg
                        className="animate-spin -ml-0.5 mr-2 h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
                        />
                      </svg>
                      Enviando…
                    </>
                  ) : (
                    'Enviar mensaje'
                  )}
                </button>
                <p className="text-muted text-xs leading-relaxed">
                  Al enviar aceptas la{' '}
                  <a
                    href="/privacidad.html"
                    className="underline underline-offset-2 hover:text-accent transition-colors"
                  >
                    política de privacidad
                  </a>.
                </p>
              </div>
            </form>
          )}

          {/* WhatsApp */}
          <div className="relative mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <span className="text-muted text-sm">o escríbenos directo por</span>
            <a
              href={whatsappLink('Hola, quiero hablar sobre un proceso que necesito mejorar.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-bg font-display font-semibold text-sm px-5 py-2.5 rounded-lg hover:opacity-85 transition-opacity"
            >
              {/* WhatsApp icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
