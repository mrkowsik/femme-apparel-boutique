import { Search, Plus, Eye } from 'lucide-react';
import { CATEGORIES } from '../data/catalog.js';

const QUICK_SIZES = [
  { id: 'M', label: 'M' },
  { id: 'L', label: 'L' },
  { id: '1X', label: '1X' },
  { id: '2X', label: '2X' },
];

const SHORT_TAB = {
  'evening-gowns': 'Gowns',
  'cocktail-mini': 'Cocktail & Mini',
  'matching-sets': 'Matching Sets',
  'jumpsuits': 'Jumpsuits',
  'tops-blouses': 'Tops',
  'bottoms-denim': 'Bottoms',
  'suiting-activewear': 'Suiting',
};

export function CatalogSection({
  products,
  activeCategory,
  onSelectCategory,
  holidayOnly,
  onToggleHoliday,
  quickSize,
  onChangeQuickSize,
  searchQuery,
  onChangeSearch,
  onQuickView,
  onQuickAdd,
  searchInputRef,
  totalCount,
}) {
  return (
    <section className="catalog-section" id="collections" aria-labelledby="catalog-heading">
      <div className="container">
        <div className="section-head">
          <h2 className="section-head__title" id="catalog-heading">
            Femme Apparel looks from regular to plus
          </h2>
          <p className="section-head__lede">
            Providenciales occasionwear and everyday sets, sized S to 3X on request.
          </p>
        </div>

        <div className="control-bar" aria-label="Catalog filters">
          <div className="category-tabs" role="tablist" aria-label="Product collections">
            {CATEGORIES.map((cat) => {
              const active = !holidayOnly && activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? 'tab-pill is-active' : 'tab-pill'}
                  onClick={() => {
                    if (holidayOnly) onToggleHoliday(false);
                    onSelectCategory(cat.slug);
                  }}
                >
                  <span>{SHORT_TAB[cat.slug] || cat.shortName}</span>
                  <span className="tab-pill__count num">{cat.count}</span>
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={holidayOnly}
              className={holidayOnly ? 'tab-pill is-active' : 'tab-pill'}
              onClick={() => {
                onToggleHoliday(true);
                onSelectCategory('all');
              }}
            >
              <span>Holiday Edit</span>
              <span className="tab-pill__count num">10</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!holidayOnly && activeCategory === 'all'}
              className={!holidayOnly && activeCategory === 'all' ? 'tab-pill is-active' : 'tab-pill'}
              onClick={() => {
                if (holidayOnly) onToggleHoliday(false);
                onSelectCategory('all');
              }}
            >
              <span>All</span>
              <span className="tab-pill__count num">{totalCount}</span>
            </button>
          </div>

          <div className="control-bar__tools">
            <div className="search-field">
              <label className="visually-hidden" htmlFor="catalog-search">
                Search garments by name, color, or fabric
              </label>
              <Search className="search-field__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
              <input
                ref={searchInputRef}
                id="catalog-search"
                className="search-field__input"
                type="search"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="Search sequin, satin, denim, or color"
              />
            </div>

            <div className="quick-size-group">
              <span className="quick-size-group__label" id="quick-size-label">
                Quick-add size:
              </span>
              <div className="seg-toggle" role="group" aria-labelledby="quick-size-label">
                {QUICK_SIZES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={quickSize === opt.id}
                    className={quickSize === opt.id ? 'seg-toggle__btn is-active' : 'seg-toggle__btn'}
                    onClick={() => onChangeQuickSize(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="catalog-status" role="status" aria-live="polite">
          <span>
            <strong className="num">{products.length}</strong>{' '}
            {products.length === 1 ? 'look' : 'looks'}
            {holidayOnly ? ' in Holiday Edit' : ''}
          </span>
          <span>Adding size {quickSize} directly (open View for S to 3X or WhatsApp inquiry)</span>
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state__title">No garments match that search.</p>
            <p className="empty-state__body">
              Clear your search filter or switch to all 70 looks to browse every Femme Apparel style.
            </p>
            <button
              type="button"
              className="btn btn--quiet"
              onClick={() => {
                onChangeSearch('');
                onToggleHoliday(false);
                onSelectCategory('all');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((item, idx) => (
              <article className="product-card" key={item.id}>
                <button
                  type="button"
                  className="product-card__media"
                  onClick={() => onQuickView(item)}
                  aria-label={`Inspect ${item.title}`}
                >
                  <img
                    className="product-card__img"
                    src={item.src}
                    alt={item.alt}
                    width="1080"
                    height="1350"
                    decoding="async"
                    loading={idx < 5 ? 'eager' : 'lazy'}
                  />
                </button>

                <div className="product-card__body">
                  <h3 className="product-card__title">{item.title}</h3>
                  <p className="product-card__fit">
                    {item.secondarySrc ? 'S-3X, 2 angles' : item.promoNote === '10 Days of FEMME pick' ? 'S-3X, Holiday' : 'S-3X'}
                  </p>

                  <div className="product-card__actions">
                    <button
                      type="button"
                      className="card-btn"
                      onClick={() => onQuickView(item)}
                    >
                      <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>View</span>
                    </button>
                    <button
                      type="button"
                      className="card-btn card-btn--add"
                      aria-label={`Add ${item.title} size ${quickSize} to bag`}
                      onClick={() => onQuickAdd(item, quickSize)}
                    >
                      <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>Add To Bag</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
