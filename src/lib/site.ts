/**
 * Datos de contacto y enlaces del sitio.
 * Lo marcado con TODO se cambia solo aquí.
 */
export const SITE = {
  name: 'Veltra Dev',

  /** Correo del dominio (Cloudflare Email Routing). Vacío = no se muestra. */
  email: 'contacto@veltradev.com',

  /** Número en formato internacional, sin '+' ni espacios. */
  whatsapp: '573244217700',

  /** Ciudad que se muestra en el footer. */
  location: 'Barranquilla, Colombia',

  /**
   * Link de agenda (Cal.com / Calendly), por ejemplo https://cal.com/veltradev.
   * Se toma de `VITE_AGENDA_URL` para poder activarlo desde Cloudflare sin
   * tocar código. Mientras esté vacío, el CTA principal usa WhatsApp con
   * mensaje precargado y el secundario lleva al formulario: nunca queda un
   * enlace muerto.
   */
  agendaUrl: import.meta.env.VITE_AGENDA_URL || '',
}

/** Dominio público, sin barra final. Se configura con VITE_SITE_URL. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://veltradev.com').replace(/\/+$/, '')

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp}`

export function whatsappLink(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}

/** CTA de agenda con respaldo en WhatsApp, para que nunca quede un enlace muerto. */
export const AGENDA_LINK =
  SITE.agendaUrl || whatsappLink('Hola, quiero agendar el diagnóstico express de Veltra Dev.')
