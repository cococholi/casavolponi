'use client'

import { useEffect, useState } from 'react'
import { BrandLogo } from './brand-logo'
import { WhatsAppIcon } from './icons'
import { navLinks, whatsappUrl } from '@/lib/site'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: scrolled ? 'rgba(255,255,255,0.94)' : 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${scrolled ? 'var(--gray-200)' : 'transparent'}`,
        transition: 'all 0.3s ease',
      }}
    >
      <nav
        className="cv-container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 76,
        }}
        aria-label="Navegación principal"
      >
        <a href="/#inicio" aria-label="Casa Volponi — Inicio">
          <BrandLogo variant="inline" tone="dark" />
        </a>

        {/* desktop links */}
        <ul className="cv-nav-desktop" style={{ listStyle: 'none', display: 'flex', alignItems: 'center', gap: 36 }}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="cv-nav-link">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={whatsappUrl('Hola Casa Volponi, quisiera hacer una consulta.')}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-btn cv-btn--outline"
              style={{ padding: '11px 22px' }}
            >
              <WhatsAppIcon size={16} />
              WhatsApp
            </a>
          </li>
        </ul>

        {/* mobile toggle */}
        <button
          type="button"
          className="cv-nav-toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span data-open={open} />
          <span data-open={open} />
          <span data-open={open} />
        </button>
      </nav>

      {/* mobile drawer */}
      <div className="cv-mobile-menu" data-open={open}>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  color: 'var(--navy)',
                  padding: '14px 0',
                  borderBottom: '1px solid var(--gray-100)',
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={whatsappUrl('Hola Casa Volponi, quisiera hacer una consulta.')}
          target="_blank"
          rel="noopener noreferrer"
          className="cv-btn cv-btn--gold"
          style={{ marginTop: 24, width: '100%' }}
          onClick={() => setOpen(false)}
        >
          <WhatsAppIcon size={18} />
          Consultar por WhatsApp
        </a>
      </div>

      <style>{`
        .cv-nav-link {
          font-family: var(--font-sans);
          font-size: 0.8rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--navy);
          position: relative;
          padding-bottom: 4px;
          transition: color 0.2s ease;
        }
        .cv-nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 1px;
          background: var(--gold);
          transition: width 0.25s ease;
        }
        .cv-nav-link:hover { color: var(--gold-deep); }
        .cv-nav-link:hover::after { width: 100%; }

        .cv-nav-toggle {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 40px;
          height: 40px;
          background: transparent;
          border: 0;
          cursor: pointer;
        }
        .cv-nav-toggle span {
          display: block;
          height: 1.5px;
          width: 24px;
          background: var(--navy);
          transition: transform 0.3s ease, opacity 0.2s ease;
        }
        .cv-nav-toggle span:nth-child(1)[data-open='true'] { transform: translateY(6.5px) rotate(45deg); }
        .cv-nav-toggle span:nth-child(2)[data-open='true'] { opacity: 0; }
        .cv-nav-toggle span:nth-child(3)[data-open='true'] { transform: translateY(-6.5px) rotate(-45deg); }

        .cv-mobile-menu {
          overflow: hidden;
          max-height: 0;
          background: var(--white);
          padding-inline: 24px;
          transition: max-height 0.35s ease, padding 0.35s ease;
        }
        .cv-mobile-menu[data-open='true'] {
          max-height: 100vh;
          padding-block: 16px 32px;
          border-bottom: 1px solid var(--gray-200);
        }

        @media (max-width: 860px) {
          .cv-nav-desktop { display: none !important; }
          .cv-nav-toggle { display: flex; }
        }
      `}</style>
    </header>
  )
}
