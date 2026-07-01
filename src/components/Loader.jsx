import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { BRAND } from '../data/site'

/**
 * Branded preloader. Counts to 100 while the app boots, then curtains up to
 * reveal the experience. Purely presentational — timed, not asset-gated, so it
 * never blocks interaction.
 */
export function Loader({ onDone }) {
  const root = useRef(null)
  const countRef = useRef(null)
  const barRef = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const obj = { v: 0 }
    const tl = gsap.timeline()
    tl.to(obj, {
      v: 100,
      duration: 1.8,
      ease: 'power2.inOut',
      onUpdate: () => setN(Math.round(obj.v)),
    })
      .to(barRef.current, { scaleX: 1, duration: 1.8, ease: 'power2.inOut' }, 0)
      .to('.loader__word', { y: '-110%', duration: 0.8, ease: 'power4.in', stagger: 0.06 }, '-=0.2')
      .to(countRef.current, { autoAlpha: 0, duration: 0.4 }, '<')
      .to(
        root.current,
        {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          onComplete: () => onDone?.(),
        },
        '-=0.2'
      )

    return () => tl.kill()
  }, [onDone])

  return (
    <div ref={root} className="loader">
      <div className="loader__inner">
        <div className="loader__mask">
          <span className="loader__word">{BRAND.name}</span>
        </div>
        <div className="loader__mask">
          <span className="loader__word loader__word--sub">Organic Seed Savers</span>
        </div>
      </div>
      <div ref={countRef} className="loader__count">
        {String(n).padStart(3, '0')}
      </div>
      <div className="loader__track">
        <div ref={barRef} className="loader__bar" />
      </div>
    </div>
  )
}
