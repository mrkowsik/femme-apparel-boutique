import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Plus, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog.js';
import { useCart } from '../context/CartContext.jsx';
import { BOUTIQUE_EASE } from './MotionPrimitives.jsx';

const SUGGESTED_TERMS = ['Satin', 'Crystal', 'Sequin', 'Jumpsuit', 'Velvet', 'Blazer'];

const DEFAULT_PICKS = PRODUCTS.filter(
  (p) => p.promoNote === '10 Days of FEMME pick'
).slice(0, 4);

function scoreProduct(item, rawQuery, tokens) {
  const titleLower = item.title.toLowerCase();
  const hay = `${item.title} ${item.category} ${item.alt} ${item.promoNote}`.toLowerCase();
  if (!tokens.every((t) => hay.includes(t))) return 0;

  let score = 2;
  if (titleLower.includes(rawQuery)) score += 25;
  for (const token of tokens) {
    if (titleLower.startsWith(token)) score += 14;
    else if (new RegExp(`\\b${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(titleLower)) {
      score += 10;
    } else if (titleLower.includes(token)) {
      score += 6;
    }
  }
  return score;
}

function HighlightedTitle({ title, tokens }) {
  if (!tokens.length) return <>{title}</>;
  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = title.split(regex);
  return (
    <>
      {parts.map((part, idx) => {
        const matched = tokens.some((t) => part.toLowerCase() === t);
        return matched ? (
          <mark className="search-highlight" key={idx}>
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        );
      })}
    </>
  );
}

export function HeaderSearch({ open, onClose }) {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { addItem } = useCart();

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const rawQuery = searchTerm.trim().toLowerCase();
  const tokens = useMemo(
    () => rawQuery.split(/\s+/).filter(Boolean),
    [rawQuery]
  );

  const matches = useMemo(() => {
    if (!rawQuery) return [];
    return PRODUCTS.map((item) => ({
      item,
      score: scoreProduct(item, rawQuery, tokens),
    }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);
  }, [rawQuery, tokens]);

  if (!open) return null;

  const visibleItems = rawQuery ? matches.slice(0, 8) : DEFAULT_PICKS;

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    onClose();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <>
      <div
        className="header-search-backdrop"
        aria-hidden="true"
        onClick={onClose}
      />

      <motion.div
        className="header-search-bar"
        role="region"
        aria-label="Live product search"
        initial={{ opacity: 0.4, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: BOUTIQUE_EASE }}
      >
        <form className="container header-search-bar__form" onSubmit={handleSubmit}>
          <div className="header-search-field">
            <Search
              size={18}
              strokeWidth={1.75}
              className="header-search-field__icon"
              aria-hidden="true"
            />
            <label className="visually-hidden" htmlFor="header-search-input">
              Search boutique garments
            </label>
            <input
              ref={inputRef}
              id="header-search-input"
              className="header-search-bar__input"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search evening gowns, sequins, jumpsuits, denim, or color…"
              autoComplete="off"
            />
            {searchTerm && (
              <button
                type="button"
                className="header-search-field__clear"
                aria-label="Clear search query"
                onClick={() => {
                  setSearchTerm('');
                  inputRef.current?.focus();
                }}
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>

          <button type="submit" className="btn">
            Search looks
          </button>
          <button
            type="button"
            className="btn btn--quiet"
            onClick={onClose}
          >
            Close
          </button>
        </form>

        <div className="header-search-results">
          <div className="container header-search-results__inner">
            <div className="header-search-suggest" role="group" aria-label="Popular searches">
              <span className="header-search-suggest__label">Popular:</span>
              {SUGGESTED_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  className={
                    rawQuery === term.toLowerCase() ? 'tab-pill is-active' : 'tab-pill'
                  }
                  onClick={() => {
                    setSearchTerm(term);
                    inputRef.current?.focus();
                  }}
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="header-search-meta" role="status" aria-live="polite">
              <span>
                {rawQuery
                  ? matches.length === 0
                    ? `No looks matched “${searchTerm.trim()}”`
                    : `Showing ${visibleItems.length} of ${matches.length} ${
                        matches.length === 1 ? 'look' : 'looks'
                      } for “${searchTerm.trim()}”`
                  : 'Featured Holiday Edit looks — type any garment name to filter live'}
              </span>
              {rawQuery && matches.length > 0 && (
                <Link
                  to={`/shop?q=${encodeURIComponent(searchTerm.trim())}`}
                  className="header-search-meta__all"
                  onClick={onClose}
                >
                  <span>View all {matches.length} results</span>
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              )}
            </div>

            {rawQuery && matches.length === 0 ? (
              <div className="header-search-empty">
                <p>
                  No boutique garments matched “{searchTerm.trim()}”. Try searching by silhouette or fabric like Satin, Crystal, Fringe, Jumpsuit, or Blazer.
                </p>
              </div>
            ) : (
              <ul className="header-search-grid" role="list">
                {visibleItems.map((item) => (
                  <li className="search-result-card" key={item.id}>
                    <Link
                      to={`/product/${item.id}`}
                      className="search-result-card__media"
                      onClick={onClose}
                    >
                      <img
                        src={item.images?.[0] || item.src}
                        alt={item.alt}
                        width="1080"
                        height="1350"
                        decoding="async"
                      />
                    </Link>

                    <div className="search-result-card__body">
                      <span className="search-result-card__cat">
                        {item.isClearance ? 'Cash & Carry' : item.category}
                      </span>
                      <Link
                        to={`/product/${item.id}`}
                        className="search-result-card__title"
                        onClick={onClose}
                      >
                        <HighlightedTitle title={item.title} tokens={tokens} />
                      </Link>
                      <div className="search-result-card__foot">
                        <span className="search-result-card__price num">
                          ${item.price}
                        </span>
                        <button
                          type="button"
                          className="card-btn card-btn--add search-result-card__btn"
                          onClick={() => {
                            addItem(item, 'M');
                            onClose();
                          }}
                        >
                          <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                          <span>Add To Bag</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
