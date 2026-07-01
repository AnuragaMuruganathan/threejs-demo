import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Batched scroll reveal. Attach the returned ref to a container; every child
 * marked with [data-reveal] fades/rises in, staggered, when it enters view.
 */
export function useReveal(deps = []) {
  const scope = useRef(null)

  useEffect(() => {
    const root = scope.current
    if (!root) return

    const items = root.querySelectorAll('[data-reveal]')
    if (!items.length) return

    const ctx = gsap.context(() => {
      ScrollTrigger.batch(items, {
        start: 'top 85%',
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.09,
            overwrite: true,
          }),
      })
    }, root)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
