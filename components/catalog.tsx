'use client'

import { useMemo, useState } from 'react'
import { brands, watches } from '@/lib/watches'
import { WatchCard } from './watch-card'
import { FleurDeLis } from './fleur-de-lis'

type Filter = 'Todas' | (typeof brands)[number]

export function Catalog() {
  const [filter, setFilter] = useState<Filter>('Todas')

  const filtered = useMemo(
    () => (filter === 'Todas' ? watches : watches.filter((w) => w.brand === filter)),
    [filter],
  )

  const options: Filter[] = ['Todas', ...brands]

  return (
    <section id="catalogo" style={{ paddingBlock: 'clamp(72px, 10vw, 120px)', background: 'var(--white)' }}>
      <div className="cv-container">
        {/* heading */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, marginBottom: 48 }}>
          <span style={{ color: 'var(--gold)' }}>
            <FleurDeLis size={34} />
          </span>
          <span className="cv-eyebrow">Selección Casa Volponi</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--navy)' }} className="text-balance">
            Nuestro Catálogo
          </h2>
          <p style={{ maxWidth: 560, color: 'var(--gray-500)', fontWeight: 300 }} className="text-pretty">
            Cada pieza es original y seleccionada a mano. Consultá por la que más
            te guste y te asesoramos personalmente.
          </p>
        </div>

        {/* brand filter */}
        <div role="tablist" aria-label="Filtrar por marca" className="cv-filter">
          {options.map((opt) => (
            <button
              key={opt}
              role="tab"
              aria-selected={filter === opt}
              className="cv-filter__btn"
              data-active={filter === opt}
              onClick={() => setFilter(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* grid */}
        <div className="cv-grid">
          {filtered.map((watch) => (
            <WatchCard key={watch.id} watch={watch} />
          ))}
        </div>
      </div>

      <style>{`
        .cv-filter {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 48px;
        }
        .cv-filter__btn {
          font-family: var(--font-sans);
          font-size: 0.74rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          padding: 10px 20px;
          border-radius: 2px;
          border: 1px solid var(--gray-200);
          background: transparent;
          color: var(--navy);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .cv-filter__btn:hover { border-color: var(--gold); color: var(--gold-deep); }
        .cv-filter__btn[data-active='true'] {
          background: var(--navy);
          border-color: var(--navy);
          color: var(--white);
        }
        .cv-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        @media (max-width: 900px) {
          .cv-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
        }
        @media (max-width: 560px) {
          .cv-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
