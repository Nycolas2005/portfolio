import { useRef } from 'react'
import { usePageMotion } from './hooks/usePageMotion'
import { Services } from './components/Services'
import { About } from './components/About'
import { CaseStudy } from './components/CaseStudy'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact/Contact'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { SkillsEducation } from './components/SkillsEducation'
import { Technologies } from './components/sections/Technologies/Technologies'
import { useLenis } from './hooks/useLenis'

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  usePageMotion(root)
  useLenis()

  return (
    <div ref={root}>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Services />
        <About />
        <CaseStudy />
        <Experience />
        <Projects />
        <Technologies />
        <SkillsEducation />
        <Contact />
      </main>
    </div>
  )
}
