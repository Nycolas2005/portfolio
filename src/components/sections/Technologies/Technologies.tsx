import { useRef } from 'react'
import { TechnologyMap } from './TechnologyMap'
import './Technologies.css'

export function Technologies() {
  const sceneRef = useRef<HTMLDivElement>(null)

  return (
    <section className="section technologies-section" id="tecnologias" aria-labelledby="technologies-title">
      <div className="container">
        <div className="technology-scene" ref={sceneRef}>
          <div className="section-head technology-section-head">
            <span className="section-num technology-section-label">05</span>
            <div>
              <h2 className="section-title technology-section-title" id="technologies-title">
                Minha stack.
              </h2>
              <p className="technology-section-subtitle">
                Tecnologias e ferramentas que utilizo no desenvolvimento de aplicações, integrações e soluções digitais.
              </p>
            </div>
          </div>

          <TechnologyMap animationScopeRef={sceneRef} />
        </div>
      </div>
    </section>
  )
}
