import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReveal } from '../../hooks/useReveal'
import { SEEDS } from '../../data/site'

gsap.registerPlugin(ScrollTrigger)

export function Seeds() {
  const scope = useReveal()
  const marquee = useRef(null)

  // Parallax marquee that drifts with scroll.
  useEffect(() => {
    if (!marquee.current) return
    const ctx = gsap.context(() => {
      gsap.to('.seeds__marquee-inner', {
        xPercent: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.seeds',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="seeds" className="section seeds" ref={scope}>
      <div className="seeds__marquee" aria-hidden>
        <div className="seeds__marquee-inner" ref={marquee}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>Heirloom&nbsp;·&nbsp;Open-Pollinated&nbsp;·&nbsp;Seed&nbsp;Savers&nbsp;·&nbsp;</span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="section__head section__head--center">
          <div className="eyebrow-row eyebrow-row--center">
            <span className="kicker" data-reveal>
              Seed Bank
            </span>
          </div>
          <h2 className="h-section" data-reveal>
            Rare seeds, saved <br /> for the next season
          </h2>
        </div>

        <div className="seeds__list">
          {SEEDS.map((s, i) => (
            <article className="seed-row" key={s.name} data-reveal>
              <span className="seed-row__index">{String(i + 1).padStart(2, '0')}</span>
              <div className="seed-row__main">
                <h3 className="seed-row__name">{s.name}</h3>
                <p className="seed-row__body">{s.body}</p>
              </div>
              <span className="seed-row__tag">{s.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
