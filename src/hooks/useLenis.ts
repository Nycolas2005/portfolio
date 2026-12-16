import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useLenis() {
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.08,
        smoothWheel: true,
        infinite: false,
        syncTouch: false,
      })
      const navigate = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          event.shiftKey
        )
          return
        const link =
          event.target instanceof Element
            ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
            : null
        if (!link?.hash) return
        const target = document.getElementById(link.hash.slice(1))
        if (!target) return
        event.preventDefault()
        if (location.hash !== link.hash) history.pushState(null, '', link.hash)
        const headerHeight = document.querySelector('header')?.offsetHeight ?? 0
        const destination = Math.max(
          0,
          Math.round(
            window.scrollY + target.getBoundingClientRect().top - headerHeight,
          ),
        )
        lenis.scrollTo(destination, {
          duration: 1.05,
          lerp: undefined,
          onComplete: () => {
            if (!target.hasAttribute('tabindex')) target.tabIndex = -1
            if (event.detail === 0) target.focus({ preventScroll: true })
          },
        })
      }
      window.addEventListener('click', navigate)
      const onScroll = () => ScrollTrigger.update()
      const frame = (seconds: number) => lenis.raf(seconds * 1000)
      lenis.on('scroll', onScroll)
      gsap.ticker.add(frame)
      return () => {
        window.removeEventListener('click', navigate)
        gsap.ticker.remove(frame)
        lenis.off('scroll', onScroll)
        lenis.destroy()
      }
    })
    return () => media.revert()
  }, [])
}
