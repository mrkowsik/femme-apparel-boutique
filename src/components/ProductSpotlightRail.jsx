import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/catalog.js';
import { ProductCard } from './ProductCard.jsx';
import { RevealBlock } from './MotionPrimitives.jsx';

const SPOTLIGHT_IDS = [
  'Dg8Xte9j6JY',
  'Dg0HJQaj00l',
  'DhD4br8D2gH',
  'DhBJSsMjyhj',
  'DhOZTS-j-y5',
  'DgF3gx6hYY9',
  'DgP2TjTiV4g',
  'DeDI5DeDEBG',
  'DgLBnvVkuGu',
  'Dfry7pvExjX',
  'DgyLkdtjyUh',
  'Dg2yv6qj5Cn',
];

function getPerView() {
  if (typeof window === 'undefined') return 4;
  return window.innerWidth <= 960 ? 2 : 4;
}

export function ProductSpotlightRail({ onQuickView, onQuickAdd }) {
  const railRef = useRef(null);
  const [perView, setPerView] = useState(getPerView);
  const [activePage, setActivePage] = useState(0);

  const spotlightItems = SPOTLIGHT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    Boolean
  );
  const pageCount = Math.max(1, Math.ceil(spotlightItems.length / perView));

  useEffect(() => {
    const onResize = () => {
      const next = getPerView();
      setPerView(next);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const syncFromScroll = useCallback(() => {
    const el = railRef.current;
    if (!el || pageCount <= 1) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / maxScroll;
    const nextPage = Math.max(0, Math.min(pageCount - 1, Math.round(ratio * (pageCount - 1))));
    setActivePage(nextPage);
  }, [pageCount]);

  const goToPage = (nextPage) => {
    const el = railRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(pageCount - 1, nextPage));
    const targetCard = el.children[clamped * perView];
    const targetLeft = targetCard ? targetCard.offsetLeft : 0;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActivePage(clamped);
  };

  const canPrev = activePage > 0;
  const canNext = activePage < pageCount - 1;
  const progressScale = pageCount <= 1 ? 1 : (activePage + 1) / pageCount;

  return (
    <section className="rail-section" aria-labelledby="spotlight-heading">
      <div className="container">
        <RevealBlock className="section-head section-head--row">
          <div>
            <h2 className="section-head__title" id="spotlight-heading">
              New arrivals
            </h2>
            <p className="section-head__lede">
              Twelve fresh S to 3X drops from @femmeappareltci.
            </p>
          </div>

          <div className="rail-controls">
            <span className="rail-counter num" aria-live="polite">
              0{activePage + 1} / 0{pageCount}
            </span>
            <button
              type="button"
              className="icon-action rail-arrow"
              aria-label="Previous new arrivals slide"
              disabled={!canPrev}
              onClick={() => goToPage(activePage - 1)}
            >
              <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-action rail-arrow"
              aria-label="Next new arrivals slide"
              disabled={!canNext}
              onClick={() => goToPage(activePage + 1)}
            >
              <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <Link to="/shop" className="btn btn--quiet">
              View all
            </Link>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.06}>
          <div
            className="spotlight-rail"
            ref={railRef}
            tabIndex={0}
            aria-label="New arrivals carousel"
            onScroll={syncFromScroll}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' && canNext) {
                e.preventDefault();
                goToPage(activePage + 1);
              } else if (e.key === 'ArrowLeft' && canPrev) {
                e.preventDefault();
                goToPage(activePage - 1);
              }
            }}
          >
            {spotlightItems.map((item) => (
              <div className="spotlight-rail__item" key={item.id}>
                <ProductCard
                  item={item}
                  quickSize="1X"
                  onQuickView={onQuickView}
                  onQuickAdd={onQuickAdd}
                />
              </div>
            ))}
          </div>

          <div className="rail-footer">
            <div className="rail-progress" aria-hidden="true">
              <span
                className="rail-progress__bar"
                style={{ transform: `scaleX(${progressScale})` }}
              />
            </div>

            <div className="rail-dots" role="group" aria-label="New arrivals slide pages">
              {Array.from({ length: pageCount }).map((_, idx) => (
                <button
                  key={`slide-dot-${idx}`}
                  type="button"
                  className={idx === activePage ? 'rail-dot is-active' : 'rail-dot'}
                  aria-label={`Show arrivals slide ${idx + 1} of ${pageCount}`}
                  aria-pressed={idx === activePage}
                  onClick={() => goToPage(idx)}
                >
                  <span className="rail-dot__pill" />
                </button>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
