'use client'

import { useState } from 'react'
import { FleurDeLis } from './fleur-de-lis'
import { WhatsAppIcon, InstagramIcon, FacebookIcon, MailIcon } from './icons'
import { site, whatsappUrl } from '@/lib/site'

export function Contacto() {
  const [form, setForm] = useState({ nombre: '', interes: '', mensaje: '' })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const msg = `Hola Casa Volponi, soy ${form.nombre || 'un cliente'}.${
      form.interes ? ` Me interesa: ${form.interes}.` : ''
    }${form.mensaje ? ` ${form.mensaje}` : ''}`
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer')
  }

  const channels = [
    { label: 'WhatsApp', value: 'Escribinos directo', href: whatsappUrl('Hola Casa Volponi, quisiera hacer una consulta.'), Icon: WhatsAppIcon },
    { label: 'Instagram', value: '@casavolponi', href: site.instagram, Icon: InstagramIcon },
    { label: 'Facebook', value: 'Casa Volponi', href: site.facebook, Icon: FacebookIcon },
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: MailIcon },
  ]

  return (
    <section id="contacto" style={{ background: 'var(--cream)', paddingBlock: 'clamp(72px, 10vw, 120px)' }}>
      <div className="cv-container">
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginBottom: 52 }}>
          <span style={{ color: 'var(--gold)' }}>
            <FleurDeLis size={34} />
          </span>
          <span className="cv-eyebrow">Contacto</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--navy)' }} className="text-balance">
            Escribinos y encontrá el reloj ideal
          </h2>
          <p style={{ maxWidth: 540, color: 'var(--gray-500)', fontWeight: 300 }} className="text-pretty">
            Estamos para asesorarte. Contanos qué buscás y te ayudamos a elegir
            la pieza perfecta.
          </p>
        </div>

        <div className="cv-contact">
          {/* channels */}
          <div className="cv-contact__channels">
            {channels.map(({ label, value, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-channel"
              >
                <span className="cv-channel__icon"><Icon size={20} /></span>
                <span>
                  <span className="cv-channel__label">{label}</span>
                  <span className="cv-channel__value">{value}</span>
                </span>
              </a>
            ))}
          </div>

          {/* form */}
          <form className="cv-form" onSubmit={handleSubmit}>
            <label className="cv-field">
              <span>Nombre</span>
              <input
                type="text"
                required
                value={form.nombre}
                onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
                placeholder="Tu nombre"
              />
            </label>
            <label className="cv-field">
              <span>Reloj de interés</span>
              <input
                type="text"
                value={form.interes}
                onChange={(e) => setForm((f) => ({ ...f, interes: e.target.value }))}
                placeholder="Ej: Seiko Presage"
              />
            </label>
            <label className="cv-field">
              <span>Mensaje</span>
              <textarea
                rows={4}
                value={form.mensaje}
                onChange={(e) => setForm((f) => ({ ...f, mensaje: e.target.value }))}
                placeholder="Contanos qué estás buscando..."
              />
            </label>
            <button type="submit" className="cv-btn cv-btn--gold" style={{ width: '100%' }}>
              <WhatsAppIcon size={18} />
              Enviar por WhatsApp
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .cv-contact {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: start;
        }
        .cv-contact__channels {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .cv-channel {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 20px;
          background: var(--white);
          border: 1px solid var(--gray-200);
          border-radius: 4px;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .cv-channel:hover { border-color: var(--gold); transform: translateX(3px); }
        .cv-channel__icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--navy);
          color: var(--gold-light);
        }
        .cv-channel__label {
          display: block;
          font-size: 0.7rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold-deep);
        }
        .cv-channel__value {
          display: block;
          font-family: var(--font-serif);
          font-size: 1.15rem;
          color: var(--navy);
        }
        .cv-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
          background: var(--white);
          padding: clamp(24px, 4vw, 40px);
          border: 1px solid var(--gray-200);
          border-radius: 4px;
        }
        .cv-field { display: flex; flex-direction: column; gap: 8px; }
        .cv-field > span {
          font-size: 0.72rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gray-500);
        }
        .cv-field input,
        .cv-field textarea {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          color: var(--ink);
          padding: 12px 14px;
          border: 1px solid var(--gray-200);
          border-radius: 3px;
          background: var(--gray-50);
          resize: vertical;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .cv-field input:focus,
        .cv-field textarea:focus {
          outline: none;
          border-color: var(--gold);
          background: var(--white);
        }
        @media (max-width: 780px) {
          .cv-contact { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
