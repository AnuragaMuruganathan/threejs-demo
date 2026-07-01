import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { BRAND, HERO_SLIDES } from '../../data/site'
import { MagneticButton } from '../ui/MagneticButton'

export function Hero({ ready }) {
  const root = useRef(null)
  const [slide, setSlide] = useState(0)

  // Intro animation once the loader is done.
  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.15, defaults: { ease: 'power4.out' } })
        .from('.hero__kicker', { autoAlpha: 0, y: 20, duration: 0.9 })
        .from('[data-hero]', { yPercent: 120, duration: 1.1, stagger: 0.08 }, '-=0.5')
        .from('.hero__meta > *', { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.12 }, '-=0.6')
        .from('.hero__scroll', { autoAlpha: 0, duration: 0.8 }, '-=0.3')
    }, root)
    return () => ctx.revert()
  }, [ready])

  // Rotate slides.
  useEffect(() => {
    if (!ready) return
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 4200)
    return () => clearInterval(id)
  }, [ready])

  const current = HERO_SLIDES[slide]
  const titleLines = current.title.split('\n')

  return (
    <section id="hero" ref={root} className="hero">
      <div className="container hero__grid">
        <div className="hero__main">
          <p className="hero__kicker kicker">{current.kicker}</p>
          <h1 className="hero__title display" key={slide}>
            {titleLines.map((line, i) => (
              <span key={i} className="hero__line">
                <span data-hero className="hero__line-inner">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="hero__meta">
            <p className="lead">{current.body}</p>
            <div className="hero__actions">
              <MagneticButton href="#products" variant="solid">
                Explore Products
              </MagneticButton>
              <MagneticButton href="#about" variant="ghost">
                Our Story
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="hero__side">
          <div className="hero__tagline">
            <span aria-hidden>❋</span>
            <p>{BRAND.tagline}</p>
          </div>
          <div className="hero__dots">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                className={`hero__dot ${i === slide ? 'is-active' : ''}`}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to content">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  )
}
