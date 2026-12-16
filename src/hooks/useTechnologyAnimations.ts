import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function useTechnologyAnimations(
  scopeRef: RefObject<HTMLElement | null>,
  ready: boolean,
  geometryKey: string,
) {
  useGSAP(
    () => {
      if (!ready || !scopeRef.current) return

      const root = scopeRef.current
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const map = root.querySelector<HTMLElement>('.technology-map')
      const lines = Array.from(root.querySelectorAll<SVGPathElement>('.technology-line'))
      const categories = Array.from(root.querySelectorAll<HTMLElement>('.technology-category'))
      const headerElements = Array.from(
        root.querySelectorAll<HTMLElement>(
          '.technology-section-label, .technology-section-title, .technology-section-subtitle',
        ),
      )

      if (reduceMotion) {
        gsap.set([...headerElements, ...categories], { clearProps: 'all' })
        gsap.set(lines, { clearProps: 'all' })
        return
      }

      gsap.fromTo(
        headerElements,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 82%',
            once: true,
          },
        },
      )

      lines.forEach((line) => {
        const length = line.getTotalLength()
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
      })

      const mainLine = root.querySelector<SVGPathElement>('.technology-line--main')
      if (mainLine && map) {
        gsap.to(mainLine, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: map,
            start: 'top 78%',
            end: 'bottom 62%',
            scrub: 0.8,
          },
        })
      }

      categories.forEach((category) => {
        const categoryId = category.dataset.category
        if (!categoryId) return

        const heading = category.querySelector<HTMLElement>('.technology-category-heading')
        const badges = Array.from(category.querySelectorAll<HTMLElement>('.technology-badge'))
        const branch = root.querySelector<SVGPathElement>(
          `.technology-line--branch[data-category="${categoryId}"]`,
        )
        const point = root.querySelector<SVGCircleElement>(
          `.technology-connection-point[data-category="${categoryId}"]`,
        )

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: category,
            start: 'top 84%',
            once: true,
          },
        })

        if (heading) {
          timeline.fromTo(
            heading,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' },
          )
        }

        if (branch) {
          timeline.to(branch, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }, 0)
        }

        if (point) {
          timeline.fromTo(
            point,
            { autoAlpha: 0, scale: 0.6, transformOrigin: 'center' },
            { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power3.out' },
            0.12,
          )
        }

        if (badges.length > 0) {
          timeline.fromTo(
            badges,
            { autoAlpha: 0, y: 20, scale: 0.97 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: 'power3.out',
            },
            0.16,
          )
        }
      })
    },
    { scope: scopeRef, dependencies: [ready, geometryKey], revertOnUpdate: true },
  )
}
