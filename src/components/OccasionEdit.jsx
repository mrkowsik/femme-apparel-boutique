import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { OCCASIONS } from '../data/boutique.js';
import { PRODUCTS } from '../data/catalog.js';
import { ProductCard } from './ProductCard.jsx';
import { BOUTIQUE_EASE, RevealBlock, RevealRowItem } from './MotionPrimitives.jsx';

export function OccasionEdit({ onQuickView, onQuickAdd }) {
  const [activeId, setActiveId] = useState(OCCASIONS[0].id);

  const current = OCCASIONS.find((o) => o.id === activeId) || OCCASIONS[0];
  const looks = current.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section className="occasion-section" aria-labelledby="occasion-heading">
      <div className="container">
        <RevealBlock className="section-head">
          <h2 className="section-head__title" id="occasion-heading">
            Styled by occasion
          </h2>
        </RevealBlock>

        <div className="occasion-tabs" role="tablist" aria-label="Shop by occasion">
          {OCCASIONS.map((occ) => {
            const isSelected = occ.id === activeId;
            return (
              <button
                key={occ.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={isSelected ? 'occasion-tab is-active' : 'occasion-tab'}
                onClick={() => setActiveId(occ.id)}
              >
                <span>{occ.label}</span>
                {isSelected && (
                  <motion.span
                    className="occasion-tab__underline"
                    layoutId="occasion-underline"
                    transition={{ duration: 0.25, ease: BOUTIQUE_EASE }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.2, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: BOUTIQUE_EASE }}
            className="occasion-panel"
          >
            <div className="occasion-panel__bar">
              <p className="occasion-panel__summary">{current.summary}</p>
              <Link to={`/collections/${current.collectionSlug}`} className="occasion-panel__link">
                <span>Explore full collection</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="product-grid product-grid--four">
              {looks.map((item, idx) => (
                <RevealRowItem key={item.id} index={idx} columns={4}>
                  <ProductCard
                    item={item}
                    quickSize="M"
                    onQuickView={onQuickView}
                    onQuickAdd={onQuickAdd}
                  />
                </RevealRowItem>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
