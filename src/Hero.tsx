import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import photo from './assets/hero-interior.webp'

const titleLines = [
  { text: 'ВКУСНО', direction: 1 },
  { text: 'В КВАДРАТЕ', direction: -1 },
]

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const section = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const hero = section.current
    const scene = hero?.querySelector('.hero__scene')
    if (!hero || !scene) return

    const media = gsap.matchMedia(hero)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom 55%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })

      timeline.to('.hero__line-text', {
        x: (_index: number, line: HTMLElement) =>
          Number(line.dataset.direction) * ((scene.clientWidth + line.offsetWidth) / 2 + 24),
      })
    })

    return () => media.revert()
  }, [])

  return (
    <section className="hero" ref={section} aria-labelledby="hero-title">
      <div className="hero__scene">
        <img
          className="hero__image"
          src={photo}
          alt=""
          width="1018"
          height="724"
          fetchPriority="high"
        />
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title" aria-label="Вкусно в квадрате">
            {titleLines.map(({ text, direction }) => (
              <span className="hero__line" key={text}>
                <span className="hero__line-text" data-direction={direction} aria-hidden="true">{text}</span>
              </span>
            ))}
          </h1>
          <p className="hero__line hero__tagline">
            <span className="hero__line-text" data-direction="1">
              <span className="hero__tagline-text">вкусное начало твоего дня</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
