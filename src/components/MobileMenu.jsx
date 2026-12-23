import { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronRight,
  Heart,
  HelpCircle,
  MapPin,
  MessageCircle,
  Ruler,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog.js';
import { BOUTIQUE_INFO } from '../data/boutique.js';
import { BOUTIQUE_EASE } from './MotionPrimitives.jsx';

export function MobileMenu({ open, onClose, bagCount, savedCount, onOpenBag, onOpenSaved }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!open) return undefined;
    window.__femmeLenis?.stop();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.__femmeLenis?.start();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        className="mobile-nav-backdrop"
        aria-hidden="true"
        onClick={onClose}
      />

      <motion.nav
        className="mobile-nav"
        id="mobile-navigation"
        aria-label="Mobile navigation"
        initial={{ opacity: 0.4, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: BOUTIQUE_EASE }}
      >
        <div className="container mobile-nav__inner">
          <div className="mobile-nav__primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'mobile-nav__feature is-active' : 'mobile-nav__feature'
              }
              onClick={onClose}
            >
              <span className="mobile-nav__feature-title">Home</span>
              <ChevronRight size={17} strokeWidth={1.75} aria-hidden="true" />
            </NavLink>

            <NavLink
              to="/shop"
              className={({ isActive }) =>
                isActive ? 'mobile-nav__feature is-active' : 'mobile-nav__feature'
              }
              onClick={onClose}
            >
              <span className="mobile-nav__feature-title">Shop All Looks</span>
              <span className="mobile-nav__feature-right">
                <span className="mobile-nav__pill num">{PRODUCTS.length}</span>
                <ChevronRight size={17} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </NavLink>

            <NavLink
              to="/collections/holiday-edit"
              className={({ isActive }) =>
                isActive ? 'mobile-nav__feature is-active' : 'mobile-nav__feature'
              }
              onClick={onClose}
            >
              <span className="mobile-nav__feature-title">Holiday Edit</span>
              <span className="mobile-nav__feature-right">
                <span className="mobile-nav__pill mobile-nav__pill--lilac">Save up to $65</span>
                <ChevronRight size={17} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </NavLink>

            <NavLink
              to="/sale"
              className={({ isActive }) =>
                isActive ? 'mobile-nav__feature is-active' : 'mobile-nav__feature'
              }
              onClick={onClose}
            >
              <span className="mobile-nav__feature-title">Cash &amp; Carry Deals</span>
              <span className="mobile-nav__feature-right">
                <span className="mobile-nav__pill mobile-nav__pill--lilac">$20 to $40</span>
                <ChevronRight size={17} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </NavLink>
          </div>

          <div className="mobile-nav__section">
            <p className="mobile-nav__heading">Collections</p>
            <div className="mobile-nav__cat-grid">
              {CATEGORIES.map((cat) => {
                const active = pathname === `/collections/${cat.slug}`;
                return (
                  <Link
                    key={cat.slug}
                    to={`/collections/${cat.slug}`}
                    className={active ? 'mobile-nav__cat is-active' : 'mobile-nav__cat'}
                    onClick={onClose}
                  >
                    <span className="mobile-nav__cat-name">{cat.shortName}</span>
                    <span className="mobile-nav__cat-count num">{cat.count}</span>
                  </Link>
                );
              })}

              <Link
                to="/shop"
                className="mobile-nav__cat mobile-nav__cat--all"
                onClick={onClose}
              >
                <span className="mobile-nav__cat-name">Browse Index</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mobile-nav__section">
            <p className="mobile-nav__heading">Boutique &amp; Fit</p>
            <div className="mobile-nav__util-grid">
              <Link className="mobile-nav__util" to="/about" onClick={onClose}>
                <Sparkles size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Our Story</span>
              </Link>

              <Link className="mobile-nav__util" to="/size-guide" onClick={onClose}>
                <Ruler size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Size Guide (S to 3X)</span>
              </Link>

              <Link className="mobile-nav__util" to="/faq" onClick={onClose}>
                <HelpCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Boutique FAQ</span>
              </Link>

              <Link className="mobile-nav__util" to="/contact" onClick={onClose}>
                <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Visit &amp; Contact</span>
              </Link>
            </div>
          </div>

          <div className="mobile-nav__actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                onClose();
                onOpenBag();
              }}
            >
              <ShoppingBag size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Bag ({bagCount})</span>
            </button>

            <button
              type="button"
              className="btn btn--quiet"
              onClick={() => {
                onClose();
                onOpenSaved();
              }}
            >
              <Heart size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Saved ({savedCount})</span>
            </button>
          </div>

          <div className="mobile-nav__concierge">
            <div className="mobile-nav__concierge-copy">
              <p className="mobile-nav__concierge-title">{BOUTIQUE_INFO.addressShort}</p>
              <p className="mobile-nav__concierge-hours">{BOUTIQUE_INFO.hoursShort}</p>
            </div>
            <a
              className="mobile-nav__wa-link"
              href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{BOUTIQUE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </motion.nav>
    </>
  );
}
