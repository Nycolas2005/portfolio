import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
export function usePageMotion(scope: RefObject<HTMLDivElement>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const select = gsap.utils.selector(scope)
        gsap.to(select('.service-track'), {
          xPercent: -100 / 3,
          ease: 'none',
          scrollTrigger: {
            trigger: select('.services')[0],
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
        gsap.from(select('.statement'), {
          opacity: 0.4,
          y: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: select('.statement')[0],
            start: 'top 96%',
            end: 'top 60%',
            scrub: 0.35,
          },
        })
        const intro = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.85 },
        })
        if (select('main .portrait img').length)
          intro.from(
            select('main .portrait img'),
            { opacity: 0, scale: 1.035, duration: 1.15 },
            0,
          )
        intro
          .from(select('main .role'), { opacity: 0, y: 10 }, 0.08)
          .from(select('h1 b'), { yPercent: 115, stagger: 0.1 }, 0.16)
          .from(
            select('main .intro,main .hero .social,main .baseline'),
            { opacity: 0, y: 16, stagger: 0.08 },
            0.44,
          )
        select(
          '.section:not(.technologies-section):not(.contact) .section-head,.bio p:not(.statement),.case-top,.experience-meta,.experience-summary p,.experience-tech,.work,.edu-block',
        ).forEach((element) => {
          gsap.from(element, {
            y: 28,
            opacity: 0.16,
            duration: 0.78,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'clamp(top 93%)',
              once: true,
            },
          })
        })
      })
      media.add(
        '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
        () => {
          const portrait = scope.current?.querySelector('.portrait')
          if (portrait)
            gsap.to(portrait.querySelector('img'), {
              y: 42,
              ease: 'none',
              scrollTrigger: {
                trigger: portrait.parentElement!,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            })
        },
      )
      const refresh = () => ScrollTrigger.refresh()
      const root = scope.current
      root?.addEventListener('toggle', refresh, true)
      return () => {
        media.revert()
        root?.removeEventListener('toggle', refresh, true)
      }
    },
    { scope },
  )
}
