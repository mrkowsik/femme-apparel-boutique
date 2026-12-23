import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../data/catalog.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { RevealBlock, RevealRowItem } from '../components/MotionPrimitives.jsx';
import { useCart } from '../context/CartContext.jsx';

export function ShopPage({ onQuickView }) {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addItem } = useCart();

  const urlQuery = searchParams.get('q') || '';
  const [sortBy, setSortBy] = useState('featured');

  const activeSlug = slug || 'all';
  const activeCat =
    activeSlug === 'holiday-edit'
      ? {
          name: '10 Days of FEMME Holiday Edit',
          shortName: 'Holiday Edit',
          slug: 'holiday-edit',
          description:
            'Eligible full-price holiday party, gala, and statement looks qualifying for Spend More, Save More (Save up to $65).',
        }
      : CATEGORIES.find((c) => c.slug === activeSlug) || {
          name: 'All Femme Apparel Looks',
          shortName: 'Shop All',
          slug: 'all',
          description:
            'Browse all 70 curated garments across seven boutique departments for regular (S to XL) and plus (1X to 3X) sizes.',
        };

  const filtered = useMemo(() => {
    const q = urlQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((item) => {
      if (activeSlug === 'holiday-edit') {
        if (item.promoNote !== '10 Days of FEMME pick') return false;
      } else if (activeSlug !== 'all' && item.categorySlug !== activeSlug) {
        return false;
      }

      if (q) {
        const hay = `${item.title} ${item.category} ${item.alt} ${item.promoNote}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeSlug, sortBy, urlQuery]);

  return (
    <div className="page-shell">
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            {activeSlug === 'all' ? (
              <span aria-current="page">Shop All</span>
            ) : (
              <>
                <Link to="/shop">Collections</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{activeCat.shortName}</span>
              </>
            )}
          </nav>

          <RevealBlock>
            <h1 className="page-banner__title">{activeCat.name}</h1>
            <p className="page-banner__lede">{activeCat.description}</p>
          </RevealBlock>
        </div>
      </section>

      <section className="catalog-section" aria-label="Collection product catalog">
        <div className="container">
          <RevealBlock className="control-bar">
            <nav className="category-tabs" aria-label="Collection navigation">
              <Link
                to="/shop"
                className={activeSlug === 'all' ? 'tab-pill is-active' : 'tab-pill'}
              >
                <span>Shop All</span>
                <span className="tab-pill__count num">{PRODUCTS.length}</span>
              </Link>

              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/collections/${cat.slug}`}
                  className={activeSlug === cat.slug ? 'tab-pill is-active' : 'tab-pill'}
                >
                  <span>{cat.shortName}</span>
                  <span className="tab-pill__count num">{cat.count}</span>
                </Link>
              ))}

              <Link
                to="/collections/holiday-edit"
                className={activeSlug === 'holiday-edit' ? 'tab-pill is-active' : 'tab-pill'}
              >
                <span>Holiday Edit</span>
                <span className="tab-pill__count num">10</span>
              </Link>
            </nav>
          </RevealBlock>

          <div className="catalog-status" role="status" aria-live="polite">
            <div className="catalog-status__summary">
              <span>
                <strong className="num">{filtered.length}</strong>{' '}
                {filtered.length === 1 ? 'look' : 'looks'} shown
                {urlQuery ? ` for “${urlQuery}”` : ' · Sample USD pricing · Click any garment for 4 studio angles'}
              </span>
              {urlQuery && (
                <button
                  type="button"
                  className="btn btn--quiet"
                  onClick={() => setSearchParams({})}
                >
                  Clear search
                </button>
              )}
            </div>

            <label className="select-group select-group--inline">
              <span className="select-group__label">Sort by</span>
              <select
                id="shop-sort"
                className="select-input"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__title">No garments match this search.</p>
              <p className="empty-state__body">
                Reset filters to view all silhouettes in this collection.
              </p>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  setSearchParams({});
                  setSortBy('featured');
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="product-grid product-grid--four">
              {filtered.map((item, idx) => (
                <RevealRowItem key={item.id} index={idx} columns={4}>
                  <ProductCard
                    item={item}
                    quickSize="M"
                    onQuickView={onQuickView}
                    onQuickAdd={addItem}
                  />
                </RevealRowItem>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
