import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getWatchById, watches } from '@/lib/watches'
import { whatsappUrl } from '@/lib/site'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { WhatsAppIcon } from '@/components/icons'
import { WatchDetailGallery } from '@/components/watch-detail-gallery'

type Props = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return watches.map((w) => ({ id: w.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const watch = getWatchById(id)
  if (!watch) return { title: 'Reloj no encontrado' }

  return {
    title: `${watch.brand} ${watch.model}`,
    description: watch.description,
    openGraph: {
      title: `${watch.brand} ${watch.model} | Casa Volponi`,
      description: watch.description,
      images: watch.images[0] ? [{ url: watch.images[0] }] : undefined,
    },
  }
}

export default async function WatchDetailPage({ params }: Props) {
  const { id } = await params
  const watch = getWatchById(id)
  if (!watch) notFound()

  const message = `Hola Casa Volponi, me interesa el ${watch.brand} ${watch.model} (${watch.price}). ¿Está disponible?`

  return (
    <>
      <Navbar />
      <main>
        <section className="cv-detail">
          <div className="cv-container">
            <nav className="cv-detail__crumb" aria-label="Breadcrumb">
              <Link href="/#catalogo">Catálogo</Link>
              <span aria-hidden="true">/</span>
              <span>
                {watch.brand} {watch.model}
              </span>
            </nav>

            <div className="cv-detail__grid">
              <WatchDetailGallery images={watch.images} alt={watch.alt} productId={watch.id} />

              <div className="cv-detail__info">
                <span className="cv-eyebrow">{watch.brand}</span>
                <h1 className="cv-detail__title">{watch.model}</h1>
                <p className="cv-detail__price">{watch.price}</p>
                <p className="cv-detail__desc">{watch.description}</p>

                <div className="cv-detail__actions">
                  <a
                    href={whatsappUrl(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-btn cv-btn--gold"
                  >
                    <WhatsAppIcon size={18} />
                    Consultar por WhatsApp
                  </a>
                  <Link href="/#catalogo" className="cv-btn cv-btn--outline">
                    Volver al catálogo
                  </Link>
                </div>

                <ul className="cv-detail__notes">
                  <li>Pieza original, seleccionada en Estados Unidos</li>
                  <li>Asesoramiento personalizado por WhatsApp</li>
                  <li>Consultá disponibilidad y formas de entrega</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />

      <style>{`
        .cv-detail {
          padding-block: clamp(40px, 6vw, 80px) clamp(72px, 10vw, 120px);
          background: var(--white);
        }
        .cv-detail__crumb {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          margin-bottom: 32px;
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--gray-500);
        }
        .cv-detail__crumb a {
          color: var(--navy);
          border-bottom: 1px solid transparent;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .cv-detail__crumb a:hover {
          color: var(--gold-deep);
          border-color: var(--gold);
        }
        .cv-detail__grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(28px, 5vw, 64px);
          align-items: start;
        }
        .cv-detail__info {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-top: 8px;
        }
        .cv-detail__title {
          font-size: clamp(2rem, 4vw, 3rem);
          color: var(--navy);
        }
        .cv-detail__price {
          font-family: var(--font-serif);
          font-size: clamp(1.6rem, 3vw, 2.1rem);
          color: var(--gold-deep);
          font-weight: 600;
        }
        .cv-detail__desc {
          font-size: 1.05rem;
          color: var(--gray-500);
          font-weight: 300;
          line-height: 1.7;
          max-width: 42ch;
        }
        .cv-detail__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 12px;
        }
        .cv-detail__notes {
          list-style: none;
          margin-top: 20px;
          padding-top: 24px;
          border-top: 1px solid var(--gray-100);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .cv-detail__notes li {
          position: relative;
          padding-left: 18px;
          font-size: 0.92rem;
          color: var(--gray-500);
          font-weight: 300;
        }
        .cv-detail__notes li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.55em;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--gold);
        }
        @media (max-width: 860px) {
          .cv-detail__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  )
}
