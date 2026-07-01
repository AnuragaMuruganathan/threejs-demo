import { useEffect, useRef, useState } from 'react'
import { NAV, BRAND } from '../data/site'
import { MagneticButton } from './ui/MagneticButton'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastY = useRef(0)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > lastY.current && y > 400) // hide on scroll down, show on up
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <div className="nav__inner container">
        <a href="#hero" className="nav__brand" aria-label={BRAND.full}>
          <span className="nav__leaf" aria-hidden>
            ❋
          </span>
          <span className="nav__name">{BRAND.name}</span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="nav__link">
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <MagneticButton href={BRAND.phoneHref} variant="ghost" className="nav__cta">
            Order Now
          </MagneticButton>
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
