import { ArrowUpRight, Plus } from 'lucide-react'
import { projects } from '../content/portfolio'
import './Projects.css'
export function Projects() {
  return (
    <section className="section container" id="projetos">
      <div className="section-head">
        <span className="section-num">04</span>
        <h2 className="section-title">Projetos selecionados.</h2>
      </div>
      {projects.map((project, index) => (
        <details key={project.name} className="work" open={index === 0}>
          <summary>
            <span className="label">0{index + 1}</span>
            <h3>{project.name}</h3>
            <span className="tools">
              {project.tech.slice(0, 2).join(' / ')}
            </span>
            <Plus aria-hidden="true" />
          </summary>
          <div>
            <p>{project.description}</p>
            <small>{project.tech.join(' · ')}</small>
            <div className="social">
              {project.liveUrl && (
                <a href={project.liveUrl}>
                  Ver projeto <ArrowUpRight size={18} />
                </a>
              )}
              {project.codeUrl && (
                <a href={project.codeUrl}>
                  Código no GitHub <ArrowUpRight size={18} />
                </a>
              )}
            </div>
          </div>
        </details>
      ))}
    </section>
  )
}
