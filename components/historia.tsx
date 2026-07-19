import { FleurDeLis } from './fleur-de-lis'

const pillars = [
  { title: 'Autenticidad', text: 'Solo relojes 100% originales, verificados pieza por pieza.' },
  { title: 'Confianza', text: 'Atención personal y transparente en cada consulta.' },
  { title: 'Elegancia', text: 'Una selección curada con criterio y buen gusto.' },
  { title: 'Detalle', text: 'Cuidamos cada aspecto, del origen hasta tu muñeca.' },
]

export function Historia() {
  return (
    <section id="historia" style={{ background: 'var(--navy)', color: 'var(--white)', paddingBlock: 'clamp(72px, 10vw, 130px)' }}>
      <div className="cv-container">
        <div className="cv-historia">
          {/* image */}
          <div className="cv-historia__media">
            <img src="/images/historia.png" alt="Relojero inspeccionando un reloj de lujo con herramientas de precisión" loading="lazy" />
            <span className="cv-historia__badge" aria-hidden="true">
              <FleurDeLis size={40} />
            </span>
          </div>

          {/* text */}
          <div className="cv-historia__text">
            <span className="cv-eyebrow" style={{ color: 'var(--gold-light)' }}>Nuestra Historia</span>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: 'var(--white)', marginTop: 14 }} className="text-balance">
              Una pasión por la relojería
            </h2>
            <hr className="cv-rule" style={{ marginBlock: 24 }} />
            <p style={{ color: 'rgba(255,255,255,0.82)', fontWeight: 300, marginBottom: 18 }} className="text-pretty">
              Casa Volponi nace de la pasión por los relojes y el respeto por lo
              auténtico. Nos especializamos en seleccionar cuidadosamente
              relojes originales adquiridos en los Estados Unidos para traerlos a
              la Argentina.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontWeight: 300 }} className="text-pretty">
              Cada pieza llega tras un proceso minucioso de verificación, porque
              creemos que un buen reloj no es solo un objeto: es una historia que
              se lleva en la muñeca y que acompaña por generaciones.
            </p>

            <ul className="cv-pillars">
              {pillars.map((p) => (
                <li key={p.title}>
                  <h3 style={{ color: 'var(--gold-light)', fontSize: '1.3rem' }}>{p.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', fontWeight: 300 }}>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .cv-historia {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 6vw, 80px);
          align-items: center;
        }
        .cv-historia__media {
          position: relative;
          border-radius: 4px;
          overflow: hidden;
          aspect-ratio: 4 / 5;
        }
        .cv-historia__media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .cv-historia__badge {
          position: absolute;
          bottom: 20px;
          right: 20px;
          color: var(--gold);
          background: rgba(8,22,39,0.7);
          backdrop-filter: blur(4px);
          padding: 12px;
          border: 1px solid rgba(176,141,87,0.4);
          border-radius: 4px;
          display: inline-flex;
        }
        .cv-pillars {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px 32px;
          margin-top: 40px;
          padding-top: 36px;
          border-top: 1px solid rgba(255,255,255,0.12);
        }
        .cv-pillars h3 { margin-bottom: 6px; }
        @media (max-width: 820px) {
          .cv-historia { grid-template-columns: 1fr; }
          .cv-historia__media { aspect-ratio: 16 / 11; }
        }
        @media (max-width: 460px) {
          .cv-pillars { grid-template-columns: 1fr; gap: 22px; }
        }
      `}</style>
    </section>
  )
}
