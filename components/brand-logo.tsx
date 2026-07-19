import { FleurDeLis } from './fleur-de-lis'

type BrandLogoProps = {
  /** stacked = icon above wordmark (hero/footer); inline = compact for navbar */
  variant?: 'stacked' | 'inline'
  /** show the "Buenos Aires, Argentina" tagline */
  tagline?: boolean
  /** color of text + icon */
  tone?: 'light' | 'dark'
  iconSize?: number
}

export function BrandLogo({
  variant = 'inline',
  tagline = false,
  tone = 'dark',
  iconSize,
}: BrandLogoProps) {
  const text = tone === 'light' ? 'var(--white)' : 'var(--navy)'

  if (variant === 'stacked') {
    return (
      <span
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <img
          src="/images/casa-volponi-logo-new.png"
          alt="Casa Volponi"
          style={{
            width:
              iconSize && iconSize < 60
                ? 'clamp(210px, 26vw, 280px)'
                : 'clamp(270px, 42vw, 440px)',
            height: 'auto',
            display: 'block',
          }}
        />
        {tagline ? (
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--gold)',
              fontSize: 'clamp(0.6rem, 1.6vw, 0.78rem)',
              letterSpacing: '0.42em',
              textTransform: 'uppercase',
              paddingLeft: '0.42em',
            }}
          >
            Buenos Aires, Argentina
          </span>
        ) : null}
      </span>
    )
  }

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        color: 'var(--gold)',
      }}
    >
      <FleurDeLis size={iconSize ?? 30} title="Casa Volponi" />
      <span
        style={{
          fontFamily: 'var(--font-serif)',
          color: text,
          fontSize: '1.32rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          fontWeight: 500,
          lineHeight: 1,
          paddingLeft: '0.18em',
        }}
      >
        Casa Volponi
      </span>
    </span>
  )
}
