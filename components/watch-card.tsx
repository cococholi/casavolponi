'use client'

import Link from 'next/link'
import type { Watch } from '@/lib/watches'
import { WhatsAppIcon } from './icons'
import { whatsappUrl } from '@/lib/site'
import { ImageGallery } from './image-gallery'

export function WatchCard({ watch }: { watch: Watch }) {
  const message = `Hola Casa Volponi, me interesa el ${watch.brand} ${watch.model} (${watch.price}). ¿Está disponible?`
  const href = `/reloj/${watch.id}`

  return (
    <article className="cv-card" data-watch-id={watch.id}>
      <div className="cv-card__media">
        <ImageGallery
          images={watch.images}
          alt={watch.alt}
          variant="card"
          productId={watch.id}
          href={href}
        />
      </div>

      <div className="cv-card__body">
        <Link href={href} className="cv-card__link">
          <span className="cv-eyebrow">{watch.brand}</span>
          <h3 className="cv-card__model">{watch.model}</h3>
          <p className="cv-card__desc">{watch.description}</p>
        </Link>

        <div className="cv-card__footer">
          <span className="cv-card__price">{watch.price}</span>
          <div className="cv-card__actions">
            <Link href={href} className="cv-card__more">
              Ver más
            </Link>
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-btn cv-btn--outline"
              style={{ padding: '11px 18px', fontSize: '0.72rem' }}
              aria-label={`Consultar por ${watch.brand} ${watch.model} por WhatsApp`}
            >
              <WhatsAppIcon size={15} />
              Consultar
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .cv-card {
          display: flex;
          flex-direction: column;
          background: var(--white);
          border: 1px solid var(--gray-200);
          border-radius: 4px;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .cv-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -24px rgba(11, 31, 58, 0.35);
          border-color: var(--gold);
        }
        .cv-card__media {
          background: var(--gray-50);
        }
        .cv-card__body {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 24px;
          border-top: 1px solid var(--gray-100);
          flex: 1;
        }
        .cv-card__link {
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }
        .cv-card__link:hover .cv-card__model {
          color: var(--gold-deep);
        }
        .cv-card__model {
          font-size: 1.4rem;
          color: var(--navy);
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .cv-card__desc {
          font-size: 0.9rem;
          color: var(--gray-500);
          line-height: 1.6;
          font-weight: 300;
          flex: 1;
        }
        .cv-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 8px;
          padding-top: 16px;
          border-top: 1px solid var(--gray-100);
          flex-wrap: wrap;
        }
        .cv-card__price {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          color: var(--gold-deep);
          font-weight: 600;
        }
        .cv-card__actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cv-card__more {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--navy);
          border-bottom: 1px solid transparent;
          padding-bottom: 2px;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .cv-card__more:hover {
          color: var(--gold-deep);
          border-color: var(--gold);
        }
      `}</style>
    </article>
  )
}
