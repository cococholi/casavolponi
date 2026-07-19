import { BrandLogo } from './brand-logo'
import { WhatsAppIcon } from './icons'
import { whatsappUrl } from '@/lib/site'

export function Hero() {
  return (
    <section
      id="inicio"
      style={{
        position: 'relative',
        minHeight: 'min(92vh, 860px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
        color: 'var(--white)',
      }}
    >
      {/* background image */}
      <img
        src="/images/hero-watch.png"
        alt="Reloj de lujo sobre fondo azul profundo"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {/* navy overlay for legibility */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(8,22,39,0.78) 0%, rgba(8,22,39,0.62) 45%, rgba(8,22,39,0.86) 100%)',
        }}
      />

      <div
        className="cv-container"
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          paddingBlock: 96,
        }}
      >
        <BrandLogo variant="stacked" tone="light" tagline iconSize={66} />

        <hr className="cv-rule" style={{ marginTop: 8 }} />

        <h1
          style={{
            fontSize: 'clamp(1.6rem, 4vw, 2.7rem)',
            fontWeight: 400,
            maxWidth: 760,
            color: 'var(--white)',
          }}
          className="text-balance"
        >
          El tiempo, en su forma más elegante.
        </h1>

        <p
          style={{
            maxWidth: 600,
            fontSize: '1.05rem',
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.82)',
            fontWeight: 300,
          }}
          className="text-pretty"
        >
          Relojes originales cuidadosamente seleccionados en los Estados Unidos
          y traídos a la Argentina. Autenticidad garantizada, atención
          personalizada.
        </p>

        <a
          href={whatsappUrl(
            'Hola Casa Volponi, vi su sitio y quisiera consultar por un reloj.',
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="cv-btn cv-btn--gold"
          style={{ marginTop: 8 }}
        >
          <WhatsAppIcon size={18} />
          Consultar por WhatsApp
        </a>
      </div>

      {/* scroll hint */}
      <a
        href="/#catalogo"
        aria-label="Ver catálogo"
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--gold-light)',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.66rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
        }}
      >
        Catálogo ↓
      </a>
    </section>
  )
}
