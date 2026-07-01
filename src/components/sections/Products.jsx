import { useRef } from 'react'
import gsap from 'gsap'
import { useReveal } from '../../hooks/useReveal'
import { PRODUCTS } from '../../data/site'

function ProductCard({ p }) {
  const card = useRef(null)
  const glow = useRef(null)

  const onMove = (e) => {
    const rect = card.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    gsap.to(card.current, {
      rotateY: (px - 0.5) * 10,
      rotateX: (0.5 - py) * 10,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 900,
    })
    if (glow.current) {
      gsap.to(glow.current, { x: px * 100 + '%', y: py * 100 + '%', duration: 0.4 })
    }
  }

  const onLeave = () => {
    gsap.to(card.current, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' })
  }

  return (
    <article
      className={`product product--${p.tone}`}
      ref={card}
      data-reveal
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <span ref={glow} className="product__glow" aria-hidden />
      <div className="product__top">
        <span className="product__cat">{p.cat}</span>
        <span className="product__mark" aria-hidden>
          ❋
        </span>
      </div>
      <h3 className="product__name">{p.name}</h3>
      <p className="product__blurb">{p.blurb}</p>
      <div className="product__foot">
        <span className="product__price">{p.price}</span>
        <span className="product__go" aria-hidden>
          →
        </span>
      </div>
    </article>
  )
}

export function Products() {
  const scope = useReveal()

  return (
    <section id="products" className="section products" ref={scope}>
      <div className="container">
        <div className="section__head">
          <div className="eyebrow-row">
            <span className="kicker" data-reveal>
              What we offer
            </span>
          </div>
          <h2 className="h-section" data-reveal>
            Pure from farm <br /> to your table
          </h2>
          <p className="lead" data-reveal>
            Rices, honeys, millets, ghee and spices — every jar sourced from trusted farmers for
            freshness, authenticity and fair value.
          </p>
        </div>

        <div className="products__grid">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.name} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
