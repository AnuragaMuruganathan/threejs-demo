import { BRAND, NAV } from '../../data/site'

const POLICIES = ['Terms & Conditions', 'Privacy Policy', 'Shipping', 'Refund & Returns']

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <a href="#hero" className="footer__brand">
            <span className="footer__leaf" aria-hidden>
              ❋
            </span>
            <span>{BRAND.full}</span>
          </a>
          <p className="footer__tagline">{BRAND.tagline}</p>
        </div>

        <div className="footer__cols">
          <nav className="footer__col">
            <span className="footer__col-title">Explore</span>
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="footer__link">
                {n.label}
              </a>
            ))}
          </nav>
          <nav className="footer__col">
            <span className="footer__col-title">Policies</span>
            {POLICIES.map((p) => (
              <a key={p} href="#contact" className="footer__link">
                {p}
              </a>
            ))}
          </nav>
          <div className="footer__col">
            <span className="footer__col-title">Reach us</span>
            <a href={BRAND.phoneHref} className="footer__link">
              {BRAND.phone}
            </a>
            <p className="footer__addr">{BRAND.address}</p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {2024}–26 {BRAND.full}
          </span>
          <span className="footer__credit">Crafted with care · Grown by nature</span>
        </div>
      </div>
    </footer>
  )
}
