import './About.css'
export function About() {
  return (
    <section id="sobre" className="section container bio">
      <div className="section-head">
        <span className="section-num">01</span>
        <h2>Sobre mim.</h2>
      </div>
      <div>
        <p className="statement">
          Minha trajetória no desenvolvimento de software começou na{' '}
          <em>Rede5</em>. Hoje, atuo no <em>Banese</em>.
        </p>
        <p>
          Na Rede5 construí minha base em desenvolvimento web, arquitetura de
          software e inteligência artificial aplicada à programação. Desde
          então, trabalhei com a criação de landing pages, websites, plataformas
          de e-commerce, desenvolvimento de APIs e automação de processos.
        </p>
        <p>
          Atualmente, atuo como Desenvolvedor Full Stack Júnior no Banese,
          contribuindo para a sustentação e evolução de aplicações bancárias que
          integram inteligência artificial, análise de documentos e recuperação
          de informações.
        </p>
        <p>
          Sou estudante de Sistemas de Informação pela UNIT e tenho interesse
          contínuo em engenharia de software, arquitetura de aplicações e
          inteligência artificial.
        </p>
      </div>
    </section>
  )
}
