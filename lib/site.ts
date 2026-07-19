// Central configuration for Casa Volponi.
// Update contact details and social links here — used across the whole site.

export const site = {
  name: 'Casa Volponi',
  location: 'Buenos Aires, Argentina',
  email: 'contacto@casavolponi.com',
  // Display phone (human-readable).
  phone: '+54 11 4033 5151',
  // WhatsApp number in international format, digits only (e.g. 54 11 ...).
  whatsappNumber: '541140335151',
  instagram: 'https://instagram.com/casavolponi',
  facebook: 'https://facebook.com/casavolponi',
} as const

/**
 * Build a WhatsApp click-to-chat URL with an optional prefilled message.
 */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export const navLinks = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Catálogo', href: '/#catalogo' },
  { label: 'Historia', href: '/#historia' },
  { label: 'Contacto', href: '/#contacto' },
] as const
