import { useEffect, useRef } from 'react'
import { caseStudy } from '../content/portfolio'
import './CaseStudy.css'

export function CaseStudy() {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const cs = caseStudy

  // Abre o estudo de caso completo quando a URL aponta para a ancora dedicada,
  // permitindo um link direto compartilhavel (#agilizamais-estudo-de-caso).
  useEffect(() => {
    const open = () => {
      if (
        window.location.hash === `#${cs.id}-estudo-de-caso` &&
        detailsRef.current
      ) {
        detailsRef.current.open = true
      }
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [cs.id])

  return (
    <section className="section case" id={cs.id} aria-labelledby="case-name">
      <div className="container">
        <div className="section-head">
          <span className="section-num">02</span>
          <h2 className="section-title">Estudo de caso.</h2>
          {/* seção de maior destaque do portfólio */}
        </div>

        <article className="case-card">
          <div className="case-top">
            <span className="case-badge">Estudo de caso · {cs.company}</span>
            <h3 className="case-name" id="case-name">
              {cs.name}
            </h3>
            <p className="case-summary">{cs.summary}</p>
            <div className="case-actions">
              <a
                className="btn btn-primary"
                href={`#${cs.id}-estudo-de-caso`}
                onClick={() => {
                  if (detailsRef.current) detailsRef.current.open = true
                }}
              >
                Ler estudo de caso
              </a>
            </div>
          </div>

          <details
            className="case-body"
            id={`${cs.id}-estudo-de-caso`}
            ref={detailsRef}
          >
            <summary
              className="eyebrow"
              style={{ cursor: 'pointer', padding: '22px 0' }}
            >
              Estudo de caso completo
            </summary>

            {/* 1. O que o produto faz */}
            <div className="case-part">
              <h3>{cs.product.heading}</h3>
              {cs.product.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="case-features">
                {cs.product.features.map((f) => (
                  <div className="case-feature" key={f.title}>
                    <strong>{f.title}</strong>
                    <span>{f.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Onde eu atuo */}
            <div className="case-part">
              <h3>{cs.myRole.heading}</h3>
              {cs.myRole.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <ul className="case-contrib">
                {cs.myRole.contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            {/* 3. Como funciona a parte de IA */}
            <div className="case-part">
              <h3>{cs.howAiWorks.heading}</h3>
              <p className="rag-plain">{cs.howAiWorks.plain}</p>
              <p className="rag-tech">{cs.howAiWorks.technical}</p>

              <div
                className="diagram"
                role="img"
                aria-label="Esquema conceitual do padrão RAG: documentos viram embeddings, a recuperação busca os trechos relevantes e o LLM elabora a análise."
              >
                {cs.howAiWorks.diagram.map((step, i) => (
                  <div
                    className="diagram-contents"
                    key={step.label}
                    style={{ display: 'contents' }}
                  >
                    <div className="diagram-step">
                      <strong>{step.label}</strong>
                      <span>{step.note}</span>
                    </div>
                    {i < cs.howAiWorks.diagram.length - 1 && (
                      <span className="diagram-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <p className="diagram-note">{cs.howAiWorks.note}</p>
            </div>
          </details>
        </article>
      </div>
    </section>
  )
}
