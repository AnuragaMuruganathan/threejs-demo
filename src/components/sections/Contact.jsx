import { useReveal } from '../../hooks/useReveal'
import { CONTACT, BRAND } from '../../data/site'
import { MagneticButton } from '../ui/MagneticButton'

export function Contact() {
  const scope = useReveal()

  return (
    <section id="contact" className="section contact" ref={scope}>
      <div className="container">
        <div className="contact__card">
          <span className="kicker" data-reveal>
            Get in touch
          </span>
          <h2 className="contact__headline" data-reveal>
            {CONTACT.headline}
          </h2>
          <p className="lead contact__lead" data-reveal>
            {CONTACT.body}
          </p>

          <div className="contact__actions" data-reveal>
            <MagneticButton href={BRAND.phoneHref} variant="solid">
              Call {BRAND.phone}
            </MagneticButton>
            <MagneticButton
              href={`https://wa.me/91${BRAND.phone}`}
              variant="ghost"
            >
              Message on WhatsApp
            </MagneticButton>
          </div>

          <div className="contact__details">
            <div data-reveal>
              <span className="contact__label">Visit the farm</span>
              <p className="contact__value">{BRAND.address}</p>
            </div>
            <div data-reveal>
              <span className="contact__label">Follow along</span>
              <p className="contact__value">
                {BRAND.socials.map((s, i) => (
                  <span key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="contact__social">
                      {s.label}
                    </a>
                    {i < BRAND.socials.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
