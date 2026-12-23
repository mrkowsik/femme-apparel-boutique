import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Heart, Menu, X, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/catalog.js';
import { useCart } from '../context/CartContext.jsx';
import { HeaderSearch } from './HeaderSearch.jsx';
import { MobileMenu } from './MobileMenu.jsx';

export function Header() {
  const { summary, setBagOpen, savedIds, setSavedOpen } = useCart();
  const { pathname, search } = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
    setCollectionsOpen(false);
  }, [pathname, search]);

  const isHome = pathname === '/';
  const isOverlay = isHome && !scrolled && !searchOpen && !menuOpen;

  const headerClass = [
    'site-header',
    isHome ? 'site-header--home' : '',
    isOverlay ? 'site-header--overlay' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div className="announcement-bar" role="region" aria-label="Boutique announcement">
        <div className="container announcement-bar__inner">
          <span>Salt Mills Plaza #32, Grace Bay</span>
          <span className="announcement-bar__sep" aria-hidden="true">/</span>
          <Link to="/collections/holiday-edit" className="announcement-bar__link">
            Holiday Edit: Save up to $65
          </Link>
          <span className="announcement-bar__sep" aria-hidden="true">/</span>
          <Link to="/sale" className="announcement-bar__link">
            Weekly $20 Cash &amp; Carry
          </Link>
        </div>
      </div>

      <header
        className={headerClass}
        id="top"
        onMouseLeave={() => setCollectionsOpen(false)}
      >

      <div className="site-header__bar">
        <div className="container site-header__inner">
          <div className="header-left">
            <button
              className="header-icon-btn menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen((prev) => !prev);
              }}
            >
              {menuOpen ? (
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <button
              className="header-icon-btn mobile-search-toggle"
              type="button"
              aria-expanded={searchOpen}
              aria-label="Search boutique catalog"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen((prev) => !prev);
              }}
            >
              <Search size={19} strokeWidth={1.65} aria-hidden="true" />
            </button>

            <nav className="primary-nav" aria-label="Primary navigation">
              <NavLink className="nav-link" to="/shop">
                Shop All
              </NavLink>

              <div className="nav-dropdown">
                <button
                  type="button"
                  className="nav-link nav-link--btn"
                  aria-expanded={collectionsOpen}
                  onClick={() => setCollectionsOpen((prev) => !prev)}
                  onMouseEnter={() => setCollectionsOpen(true)}
                >
                  <span>Collections</span>
                  <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" />
                </button>

                {collectionsOpen && (
                  <div className="nav-popover" role="region" aria-label="Collection menu">
                    <div className="nav-popover__grid">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          to={`/collections/${cat.slug}`}
                          className="nav-popover__item"
                          onClick={() => setCollectionsOpen(false)}
                        >
                          <span>{cat.name}</span>
                          <span className="nav-popover__count num">{cat.count}</span>
                        </Link>
                      ))}
                      <Link
                        to="/collections/holiday-edit"
                        className="nav-popover__item"
                        onClick={() => setCollectionsOpen(false)}
                      >
                        <span>10 Days of FEMME Holiday Edit</span>
                        <span className="nav-popover__count num">10</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <NavLink className="nav-link" to="/sale">
                Cash &amp; Carry
              </NavLink>
              <NavLink className="nav-link" to="/about">
                Our Story
              </NavLink>
              <NavLink className="nav-link" to="/contact">
                Contact
              </NavLink>
            </nav>
          </div>

          <Link className="brand-link" to="/" aria-label="Femme Apparel Boutique home">
            <img
              className="brand-logo"
              src="/images/logo-header.png"
              alt="Femme Apparel"
              width="1529"
              height="635"
            />
          </Link>

          <div className="header-actions">
            <button
              className="header-icon-btn header-search-desktop"
              type="button"
              aria-expanded={searchOpen}
              aria-label="Search boutique catalog"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen((prev) => !prev);
              }}
            >
              <Search size={19} strokeWidth={1.65} aria-hidden="true" />
            </button>

            <Link
              className="header-icon-btn header-icon-btn--hide-xs"
              to="/contact"
              aria-label="Client concierge & Salt Mills #32 showroom"
            >
              <User size={19} strokeWidth={1.65} aria-hidden="true" />
            </Link>

            <button
              className="header-icon-btn header-icon-btn--count"
              type="button"
              onClick={() => setSavedOpen(true)}
              aria-label={`Open saved looks (${savedIds.length} saved)`}
            >
              <Heart size={19} strokeWidth={1.65} aria-hidden="true" />
              <span className="icon-badge num">{savedIds.length}</span>
            </button>

            <button
              className="header-icon-btn header-icon-btn--count"
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`Open shopping bag with ${summary.totalCount} items`}
            >
              <ShoppingBag size={19} strokeWidth={1.65} aria-hidden="true" />
              <span className="icon-badge num">{summary.totalCount}</span>
            </button>
          </div>
        </div>
      </div>

      <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        bagCount={summary.totalCount}
        savedCount={savedIds.length}
        onOpenBag={() => setBagOpen(true)}
        onOpenSaved={() => setSavedOpen(true)}
      />
      </header>
    </>
  );
}
