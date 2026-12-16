import { BookOpen } from 'lucide-react'
import { education } from '../content/portfolio'
import './SkillsEducation.css'

export function SkillsEducation() {
  return (
    <section
      className="section education-section"
      id="formacao"
      aria-labelledby="education-title"
    >
      <div className="container">
        <div className="section-head">
          <span className="section-num">06</span>
          <h2 className="section-title" id="education-title">
            Formação.
          </h2>
        </div>

        <div className="edu-grid">
          <div className="edu-block">
            <div className="edu-heading">
              <BookOpen size={19} aria-hidden="true" />
              <h3 className="edu-title">Graduação</h3>
            </div>
            {education.map((item) => (
              <div className="edu-item" key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.institution}</span>
                {item.detail && (
                  <span className="edu-detail">{item.detail}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
