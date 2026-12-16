import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Globe } from 'lucide-react'
import { profile, links } from '../content/portfolio'
import './Hero.css'
export function Hero() {
  const [portrait, setPortrait] = useState(profile.portrait)
  return (
    <section className="hero" aria-label="Apresentação">
      <div className={'container stage' + (portrait ? '' : ' solo')}>
        {portrait && (
          <div className="portrait">
            <img
              src={portrait}
              width="864"
              height="1152"
              alt="Nycolas Davi"
              onError={() => setPortrait(null)}
            />
          </div>
        )}
        <div className="identity">
          <p className="label role">{profile.heroTitle}</p>
          <h1 className="hero-name" aria-label={profile.name}>
            {profile.heroName.map((line) => (
              <span key={line}>
                <b>{line}</b>
              </span>
            ))}
          </h1>
          <p className="intro">
            Desenvolvo landing pages, sites institucionais e lojas virtuais, unindo funcionalidade, tecnologia e experiência do usuário. No Banese, atuo com aplicações bancárias e soluções de inteligência artificial, ampliando minha experiência no desenvolvimento de produtos digitais.
          </p>
          <div className="social">
            {[
              ['GitHub', links.github],
              ['LinkedIn', links.linkedin],
              ['Contato', '#contato'],
            ].map(([name, href]) => (
              <a href={href} key={name}>
                {name}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container baseline label">
        <span>
          <Globe size={16} />
          Aracaju, SE · Brasil
        </span>
        <a href="#sobre">
          Role para explorar <ArrowDown size={17} />
        </a>
      </div>
    </section>
  )
}
