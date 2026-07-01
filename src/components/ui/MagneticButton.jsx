import { useRef } from 'react'
import gsap from 'gsap'

/**
 * A magnetic button: the label eases toward the cursor while hovered and
 * springs back on leave. Works as a link (href) or a button.
 */
export function MagneticButton({ children, href, variant = 'solid', onClick, className = '' }) {
  const wrap = useRef(null)
  const label = useRef(null)

  const onMove = (e) => {
    const rect = wrap.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(wrap.current, { x: x * 0.28, y: y * 0.4, duration: 0.6, ease: 'power3.out' })
    gsap.to(label.current, { x: x * 0.14, y: y * 0.2, duration: 0.6, ease: 'power3.out' })
  }

  const onLeave = () => {
    gsap.to([wrap.current, label.current], {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.4)',
    })
  }

  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      ref={wrap}
      href={href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`btn btn--${variant} ${className}`}
    >
      <span ref={label} className="btn__label">
        {children}
        <span className="btn__arrow" aria-hidden>
          →
        </span>
      </span>
    </Tag>
  )
}
