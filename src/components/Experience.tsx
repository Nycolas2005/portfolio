import type { ElementType } from 'react'
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Server,
  Workflow,
} from 'lucide-react'
import { professionalTechnologies } from '../data/technologies'
import type { ExperienceArea } from '../content/portfolio'
import { experiences } from '../content/portfolio'
import { TechnologyBadge } from './sections/Technologies/TechnologyBadge'
import './Experience.css'

const areaIcons: Record<ExperienceArea['id'], ElementType> = {
  'full-stack': Code2,
  data: Database,
  'artificial-intelligence': BrainCircuit,
  devops: Workflow,
  'web-development': Code2,
  'back-end-integrations': Server,
  'architecture-quality': Layers,
}

export function Experience() {
  return (
    <section
      className="section experience-section"
      id="experiencia"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <div className="section-head">
          <span className="section-num">03</span>
          <h2 className="section-title" id="experience-title">
            Experiência.
          </h2>
        </div>

        <div className="experience-list">
          {experiences.map((experience) => (
            <article
              className="experience-editorial"
              key={`${experience.heading}-${experience.project}`}
            >
              <div className="experience-meta">
                <span className="experience-kicker">
                  {experience.status === 'Atual'
                    ? 'Experiência atual'
                    : experience.status}
                </span>
                <h3>{experience.heading}</h3>
                {experience.period && (
                  <p className="experience-company-legal">
                    {experience.period}
                  </p>
                )}
                {experience.organization && (
                  <p className="experience-company-legal">
                    {experience.organization}
                  </p>
                )}
                <p className="experience-area">{experience.area}</p>
                {experience.project && (
                  <div className="experience-project">
                    <span>Projeto</span>
                    <strong>{experience.project}</strong>
                  </div>
                )}
                {experience.status === 'Atual' && (
                  <span className="experience-status">
                    <span aria-hidden="true" />
                    {experience.status}
                  </span>
                )}
              </div>

              <div className="experience-content">
                <div className="experience-summary">
                  {experience.summary.split('\n\n').map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {experience.caseStudyId && (
                  <a
                    className="experience-case-link"
                    href={`#${experience.caseStudyId}`}
                  >
                    Ver estudo de caso
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}

                {experience.responsibilities.length > 0 && (
                  <details className="experience-details">
                    <summary>
                      <span>Ver responsabilidades por área</span>
                      <span
                        className="experience-summary-icon"
                        aria-hidden="true"
                      >
                        ↓
                      </span>
                    </summary>
                    <div className="responsibility-grid">
                      {experience.responsibilities.map((area) => {
                        const Icon = areaIcons[area.id]

                        return (
                          <section
                            className="responsibility-area"
                            key={area.id}
                          >
                            <div className="responsibility-heading">
                              <Icon
                                size={19}
                                aria-hidden="true"
                                strokeWidth={1.7}
                              />
                              <h4>{area.title}</h4>
                            </div>
                            <ul>
                              {area.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </section>
                        )
                      })}
                    </div>
                  </details>
                )}
              </div>

              {experience.technologyIds.length > 0 && (
                <>
                  <div className="experience-divider" />
                  <div className="experience-tech">
                    <span className="experience-tech-label">
                      Tecnologias e integrações
                    </span>
                    <div className="technology-badges experience-tech-list">
                      {professionalTechnologies
                        .filter((t) => experience.technologyIds.includes(t.id))
                        .map((technology) => (
                          <TechnologyBadge
                            key={technology.id}
                            technology={technology}
                          />
                        ))}
                    </div>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
