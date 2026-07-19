import { WhatsAppIcon } from './icons'
import { whatsappUrl } from '@/lib/site'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl('Hola Casa Volponi, quisiera hacer una consulta.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      style={{
        position: 'fixed',
        right: 'clamp(16px, 3vw, 28px)',
        bottom: 'clamp(16px, 3vw, 28px)',
        zIndex: 60,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 60,
        height: 60,
        borderRadius: '50%',
        background: '#25D366',
        color: '#fff',
        boxShadow: '0 12px 28px -8px rgba(0,0,0,0.45)',
      }}
      className="cv-wa-float"
    >
      <WhatsAppIcon size={30} />
      <style>{`
        .cv-wa-float { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .cv-wa-float:hover { transform: scale(1.08); box-shadow: 0 16px 34px -8px rgba(0,0,0,0.5); }
      `}</style>
    </a>
  )
}
