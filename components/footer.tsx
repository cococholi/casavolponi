import { BrandLogo } from './brand-logo'
import { InstagramIcon, FacebookIcon, MailIcon, WhatsAppIcon } from './icons'
import { navLinks, site, whatsappUrl } from '@/lib/site'

export function Footer() {
  const year = new Date().getFullYear()

  const socials = [
    { label: 'WhatsApp', href: whatsappUrl(), Icon: WhatsAppIcon },
    { label: 'Instagram', href: site.instagram, Icon: InstagramIcon },
    { label: 'Facebook', href: site.facebook, Icon: FacebookIcon },
    { label: 'Email', href: `mailto:${site.email}`, Icon: MailIcon },
  ]

  return (
    <footer style={{ background: 'var(--navy-deep)', color: 'rgba(255,255,255,0.7)', paddingBlock: 56 }}>
      <div
        className="cv-container"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, textAlign: 'center' }}
      >
        <BrandLogo variant="stacked" tone="light" tagline iconSize={48} />

        <nav aria-label="Navegación del pie">
          <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 28 }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  style={{
                    fontSize: '0.76rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.75)',
                  }}
                  className="cv-footer-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul style={{ listStyle: 'none', display: 'flex', gap: 14 }}>
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="cv-footer-social"
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>

        <hr style={{ border: 0, borderTop: '1px solid rgba(255,255,255,0.12)', width: '100%', maxWidth: 420 }} />

        <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', fontWeight: 300 }}>
          © {year} {site.name} · {site.location}. Todos los derechos reservados.
        </p>
      </div>

      <style>{`
        .cv-footer-link { transition: color 0.2s ease; }
        .cv-footer-link:hover { color: var(--gold-light); }
        .cv-footer-social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.18);
          color: rgba(255,255,255,0.8);
          transition: all 0.2s ease;
        }
        .cv-footer-social:hover {
          border-color: var(--gold);
          color: var(--gold-light);
          background: rgba(176,141,87,0.1);
        }
      `}</style>
    </footer>
  )
}
