import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, Copy } from 'lucide-react'
import { links } from '../../content/portfolio'
import { socialLinks } from '../../data/socialLinks'
import { Footer } from '../Footer/Footer'
import { SocialCard } from './SocialCard'
import { ResumeButton } from './ResumeButton'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function Contact() {
  const scope = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const select = gsap.utils.selector(scope)
        const trigger = scope.current as Element

        const timeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger,
            start: 'clamp(top 80%)',
            once: true,
          },
        })

        timeline
          .from(select('.contact-eyebrow'), {
            opacity: 0,
            y: 16,
            duration: 0.6,
          })
          .from(
            select('.contact-title-fill'),
            { yPercent: 115, duration: 0.8 },
            0.1,
          )
          .from(
            select('.contact-title-outline'),
            { opacity: 0, y: 24, duration: 0.8 },
            0.25,
          )
          .from(
            select('.social-card'),
            {
              opacity: 0,
              y: 35,
              scale: 0.96,
              duration: 0.8,
              stagger: 0.1,
            },
            0.4,
          )
          .from(
            select('.resume-button'),
            { opacity: 0, y: 20, duration: 0.7 },
            '-=0.2',
          )
          .from(
            select('.contact-footer'),
            { opacity: 0, y: 20, duration: 0.7 },
            '-=0.3',
          )

        // Preenchimento progressivo da segunda linha, acompanhando a rolagem.
        const fillTarget = select('.contact-title-outline-fill')
        if (fillTarget.length)
          gsap.fromTo(
            fillTarget,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              ease: 'none',
              scrollTrigger: {
                trigger: select('.contact-title')[0],
                start: 'clamp(top 85%)',
                end: 'clamp(bottom 60%)',
                scrub: 0.4,
              },
            },
          )
      })
      return () => media.revert()
    },
    { scope },
  )

  return (
    <section
      ref={scope}
      className="section contact"
      id="contato"
      aria-labelledby="contact-title"
    >
      <div className="container contact-inner">
        <p className="label contact-eyebrow">07 / Contato</p>

        <h2 className="contact-title" id="contact-title">
          <span className="contact-title-fill">Vamos conversar?</span>
          <span className="contact-title-outline" aria-hidden="true">
            <span className="contact-title-outline-fill">Vamos construir.</span>
            Vamos construir.
          </span>
          <span className="sr-only">Vamos construir.</span>
        </h2>

        <div className="contact-email">
          <a href={`mailto:${links.email}`}>{links.email}</a>
          <button
            type="button"
            className="contact-copy"
            aria-label="Copiar e-mail"
            onClick={copyEmail}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            <span className="sr-only" role="status">
              {copied ? 'E-mail copiado' : ''}
            </span>
          </button>
        </div>

        <div className="social-cards" role="list">
          {socialLinks.map((link) => (
            <div role="listitem" key={link.id}>
              <SocialCard link={link} />
            </div>
          ))}
        </div>

        <ResumeButton />
      </div>

      <Footer />
    </section>
  )
}
