import {
  isHoneypotFilled,
  validateContact,
  type ContactPayload,
} from '../../src/lib/contact'

interface Env {
  /** Clave de API de Resend. */
  RESEND_API_KEY?: string
  /** Correo que recibe los mensajes. */
  CONTACT_TO?: string
  /** Remitente verificado en Resend. */
  CONTACT_FROM?: string
  /** Secret de Cloudflare Turnstile. Si falta, no se exige verificación. */
  TURNSTILE_SECRET?: string
}

interface Body extends ContactPayload {
  turnstileToken?: string
}

const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })

const clean = (value: string): string => value.replace(/[\r\n]+/g, ' ').trim()

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context

  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return json({ error: 'El cuerpo de la petición no es JSON válido.' }, 400)
  }

  const errors = validateContact(body)
  if (errors.length > 0) {
    return json({ error: errors[0], errors }, 400)
  }

  // Honeypot: respondemos 200 para no darle señales al bot.
  if (isHoneypotFilled(body)) {
    return json({ ok: true })
  }

  // Verificación anti-spam (opcional según configuración).
  if (env.TURNSTILE_SECRET) {
    if (!body.turnstileToken) {
      return json({ error: 'Falta la verificación anti-spam. Recarga la página e intenta de nuevo.' }, 400)
    }

    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET,
        response: body.turnstileToken,
      }),
    })
    const result = (await verify.json().catch(() => ({}))) as { success?: boolean }

    if (!result.success) {
      return json({ error: 'La verificación anti-spam falló. Recarga la página e intenta de nuevo.' }, 400)
    }
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO) {
    console.error('contact: faltan RESEND_API_KEY o CONTACT_TO')
    return json({ error: 'El formulario no está configurado todavía.' }, 500)
  }

  const name = clean(body.name)
  const email = clean(body.email)
  const company = clean(body.company ?? '')
  const message = body.message.trim()

  const text = [
    `Nombre:   ${name}`,
    `Email:    ${email}`,
    `Empresa:  ${company || '—'}`,
    `Necesita: ${body.need}`,
    '',
    'Mensaje:',
    message,
  ].join('\n')

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM || 'Veltra Dev <contacto@veltradev.com>',
      to: [env.CONTACT_TO],
      reply_to: email,
      subject: `Nuevo contacto: ${name}`,
      text,
    }),
  })

  if (!response.ok) {
    console.error('contact: Resend respondió', response.status, await response.text())
    return json({ error: 'No pudimos enviar el mensaje. Intenta de nuevo en unos minutos.' }, 502)
  }

  return json({ ok: true })
}
