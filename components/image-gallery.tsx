'use client'

import Link from 'next/link'
import { useState, type MouseEvent } from 'react'

type ImageGalleryProps = {
  images: string[]
  alt: string
  /** Compact mode for catalog cards */
  variant?: 'card' | 'detail'
  /** Optional product id for design-tool hooks */
  productId?: string
  /** If set, clicking the main image navigates here (arrows/dots stay local) */
  href?: string
}

export function ImageGallery({
  images,
  alt,
  variant = 'card',
  productId,
  href,
}: ImageGalleryProps) {
  const [index, setIndex] = useState(0)
  const total = images.length
  const hasMultiple = total > 1
  const current = images[index] ?? images[0]

  const go = (dir: -1 | 1) => (e: MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIndex((i) => (i + dir + total) % total)
  }

  const select = (i: number) => (e: MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIndex(i)
  }

  const image = (
    <img
      src={current || '/placeholder.svg'}
      alt={alt}
      loading="lazy"
      data-product-image={productId}
    />
  )

  return (
    <div className={`cv-gallery cv-gallery--${variant}`} data-has-multiple={hasMultiple}>
      <div className="cv-gallery__stage">
        {href ? (
          <Link href={href} className="cv-gallery__image-link" aria-label={alt}>
            {image}
          </Link>
        ) : (
          image
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              className="cv-gallery__nav cv-gallery__nav--prev"
              onClick={go(-1)}
              aria-label="Foto anterior"
            >
              ‹
            </button>
            <button
              type="button"
              className="cv-gallery__nav cv-gallery__nav--next"
              onClick={go(1)}
              aria-label="Foto siguiente"
            >
              ›
            </button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="cv-gallery__dots" role="tablist" aria-label="Fotos del reloj">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Foto ${i + 1} de ${total}`}
              className="cv-gallery__dot"
              data-active={i === index}
              onClick={select(i)}
            />
          ))}
        </div>
      )}

      {hasMultiple && variant === 'detail' && (
        <div className="cv-gallery__thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className="cv-gallery__thumb"
              data-active={i === index}
              onClick={select(i)}
              aria-label={`Ver foto ${i + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}

      <style>{`
        .cv-gallery {
          position: relative;
          width: 100%;
        }
        .cv-gallery__stage {
          position: relative;
          aspect-ratio: 1 / 1;
          background: var(--gray-50);
          overflow: hidden;
        }
        .cv-gallery--card .cv-gallery__stage {
          padding: 28px;
        }
        .cv-gallery--detail .cv-gallery__stage {
          padding: clamp(16px, 4vw, 40px);
          border-radius: 4px;
          border: 1px solid var(--gray-200);
        }
        .cv-gallery__image-link {
          display: block;
          width: 100%;
          height: 100%;
        }
        .cv-gallery__stage img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          transition: opacity 0.25s ease;
        }
        .cv-gallery--card .cv-gallery__stage img {
          mix-blend-mode: multiply;
        }
        .cv-gallery__nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--gray-200);
          background: rgba(255, 255, 255, 0.92);
          color: var(--navy);
          font-size: 1.35rem;
          line-height: 1;
          cursor: pointer;
          display: grid;
          place-items: center;
          opacity: 0;
          transition: opacity 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .cv-gallery:hover .cv-gallery__nav,
        .cv-gallery:focus-within .cv-gallery__nav {
          opacity: 1;
        }
        .cv-gallery--detail .cv-gallery__nav {
          opacity: 1;
          width: 44px;
          height: 44px;
        }
        .cv-gallery__nav:hover {
          border-color: var(--gold);
          background: var(--white);
        }
        .cv-gallery__nav--prev { left: 10px; }
        .cv-gallery__nav--next { right: 10px; }

        .cv-gallery__dots {
          display: flex;
          justify-content: center;
          gap: 6px;
          padding: 10px 0 0;
        }
        .cv-gallery--card .cv-gallery__dots {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 10px;
          padding: 0;
          z-index: 2;
        }
        .cv-gallery__dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          border: 0;
          padding: 0;
          background: rgba(11, 31, 58, 0.25);
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .cv-gallery__dot[data-active='true'] {
          background: var(--gold);
          transform: scale(1.2);
        }

        .cv-gallery__thumbs {
          display: flex;
          gap: 10px;
          margin-top: 14px;
          overflow-x: auto;
          padding-bottom: 4px;
        }
        .cv-gallery__thumb {
          flex: 0 0 72px;
          width: 72px;
          height: 72px;
          padding: 6px;
          border: 1px solid var(--gray-200);
          border-radius: 3px;
          background: var(--gray-50);
          cursor: pointer;
          transition: border-color 0.2s ease;
        }
        .cv-gallery__thumb[data-active='true'] {
          border-color: var(--gold);
        }
        .cv-gallery__thumb img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        @media (max-width: 560px) {
          .cv-gallery__nav { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
