import { ArrowUp } from 'lucide-react'
import { profile } from '../../content/portfolio'
import './Footer.css'

export function Footer() {
  return (
    <footer className="contact-footer">
      <div className="container contact-footer-inner">
        <span className="contact-footer-copy">
          © {new Date().getFullYear()} {profile.name}.
        </span>
        <span className="contact-footer-location">
          Aracaju, Sergipe — Brasil
        </span>
        <a className="contact-footer-top" href="#conteudo">
          Voltar ao topo
          <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
