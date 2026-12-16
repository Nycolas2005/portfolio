import { useEffect, useRef, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import './Nav.css'
const destinations = [
  ['sobre', 'Sobre'],
  ['experiencia', 'Experiência'],
  ['projetos', 'Projetos'],
  ['tecnologias', 'Stack'],
  ['contato', 'Contato'],
]
export function Nav() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    const update = () => {
      const current = destinations
        .filter(
          ([id]) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <
            innerHeight * 0.45,
        )
        .pop()
      header.current
        ?.querySelectorAll('nav a')
        .forEach((a) =>
          a.setAttribute(
            'aria-current',
            a.getAttribute('href') === '#' + current?.[0]
              ? 'location'
              : 'false',
          ),
        )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="container bar">
        <a
          className="brand"
          href="#conteudo"
          aria-label="Nycolas Davi, início"
          onClick={() => setOpen(false)}
        >
          ND.
        </a>
        <button
          ref={toggle}
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" className={open ? 'expanded' : ''}>
          {destinations.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
              {label}
              {id === 'contato' && <ArrowUpRight size={16} />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
