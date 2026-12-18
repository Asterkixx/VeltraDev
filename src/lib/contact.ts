export const NEEDS = [
  { value: 'diagnostico', label: 'Diagnóstico y auditoría de procesos' },
  { value: 'digitalizacion', label: 'Digitalización' },
  { value: 'software', label: 'Software a medida' },
  { value: 'colaboracion', label: 'Quiero colaborar / trabajar contigo' },
  { value: 'otro', label: 'Otro' },
] as const

export type Need = (typeof NEEDS)[number]['value']

export interface ContactPayload {
  name: string
  email: string
  company?: string
  need: Need
  message: string
  /** Honeypot: debe llegar siempre vacío. */
  website?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim())
}

/**
 * Validación compartida entre el formulario y la Pages Function.
 * Devuelve los mensajes de error listos para mostrar; vacío = válido.
 */
export function validateContact(input: Partial<ContactPayload>): string[] {
  const errors: string[] = []

  const name = (input.name ?? '').trim()
  const email = (input.email ?? '').trim()
  const company = (input.company ?? '').trim()
  const message = (input.message ?? '').trim()

  if (name.length < 2) errors.push('Escribe tu nombre.')
  else if (name.length > 80) errors.push('El nombre es demasiado largo.')

  if (!EMAIL_RE.test(email)) errors.push('Escribe un correo válido.')
  else if (email.length > 160) errors.push('El correo es demasiado largo.')

  if (company.length > 120) errors.push('El nombre de la empresa es demasiado largo.')

  if (!NEEDS.some((need) => need.value === input.need)) {
    errors.push('Elige el tipo de necesidad.')
  }

  if (message.length < 10) errors.push('Cuéntanos un poco más (mínimo 10 caracteres).')
  else if (message.length > 2000) errors.push('El mensaje es demasiado largo (máximo 2000 caracteres).')

  return errors
}

export function isHoneypotFilled(input: Partial<ContactPayload>): boolean {
  return Boolean((input.website ?? '').trim())
}
