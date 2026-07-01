import { useReveal } from '../../hooks/useReveal'
import { VALUES, BRAND } from '../../data/site'

export function About() {
  const scope = useReveal()

  return (
    <section id="about" className="section about" ref={scope}>
      <div className="container">
        <div className="about__head">
          <div className="eyebrow-row">
            <span className="kicker" data-reveal>
              Who we are
            </span>
          </div>
          <h2 className="h-section about__statement">
            <span data-reveal>We save seeds, honour</span>{' '}
            <span data-reveal>farmers, and grow food</span>{' '}
            <span data-reveal>
              that is <em>completely natural</em>.
            </span>
          </h2>
          <p className="lead about__lead" data-reveal>
            {BRAND.full} began as a promise to keep traditional varieties alive — free from
            chemicals, direct from the soil that raised them.
          </p>
        </div>

        <div className="about__values">
          {VALUES.map((v) => (
            <article className="value" key={v.n} data-reveal>
              <span className="value__n">{v.n}</span>
              <h3 className="value__title">{v.title}</h3>
              <p className="value__body">{v.body}</p>
            </article>
          ))}
        </div>

        <div className="about__stats" data-reveal>
          <Stat value="100%" label="Chemical-free" />
          <Stat value="60+" label="Heirloom varieties" />
          <Stat value="Direct" label="From the farmer" />
          <Stat value="Tamil Nadu" label="Rooted in Vellore" />
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div className="stat">
      <span className="stat__value">{value}</span>
      <span className="stat__label">{label}</span>
    </div>
  )
}
