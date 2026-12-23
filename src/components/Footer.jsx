import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/catalog.js';
import { BOUTIQUE_INFO } from '../data/boutique.js';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link to="/" className="footer-logo-plate" aria-label="Femme Apparel Boutique home">
            <img
              className="footer-logo"
              src="/images/logo-full.png"
              alt="Femme Apparel: Unique clothing for regular and plus size ladies"
              width="1529"
              height="694"
              decoding="async"
            />
          </Link>
          <p className="site-footer__address">{BOUTIQUE_INFO.addressShort}</p>
          <p className="site-footer__note">{BOUTIQUE_INFO.hoursShort}</p>
          <p className="site-footer__note">
            <a
              className="footer-link"
              href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
            >
              {BOUTIQUE_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Collections</h2>
          <ul className="site-footer__list">
            <li>
              <Link to="/shop" className="footer-link">
                Shop All
              </Link>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link to={`/collections/${cat.slug}`} className="footer-link">
                  {cat.shortName}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/collections/holiday-edit" className="footer-link">
                Holiday Edit
              </Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Boutique</h2>
          <ul className="site-footer__list">
            <li>
              <Link to="/about" className="footer-link">
                Our Story
              </Link>
            </li>
            <li>
              <Link to="/sale" className="footer-link">
                Cash &amp; Carry
              </Link>
            </li>
            <li>
              <Link to="/size-guide" className="footer-link">
                Size Guide
              </Link>
            </li>
            <li>
              <Link to="/faq" className="footer-link">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/cart" className="footer-link">
                Bag
              </Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Policies</h2>
          <ul className="site-footer__list">
            <li>
              <Link to="/privacy-policy" className="footer-link">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="footer-link">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/shipping-pickup" className="footer-link">
                Shipping &amp; Pickup
              </Link>
            </li>
            <li>
              <Link to="/returns" className="footer-link">
                Returns
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p className="site-footer__legal">Femme Apparel · Grace Bay, TCI</p>
        <p className="site-footer__legal">TikTok {BOUTIQUE_INFO.tiktok}</p>
      </div>
    </footer>
  );
}
