import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FABRIC_CAPSULES } from '../data/boutique.js';
import { PRODUCTS } from '../data/catalog.js';
import { ProductCard } from './ProductCard.jsx';
import { BOUTIQUE_EASE, RevealBlock, RevealRowItem } from './MotionPrimitives.jsx';

export function FabricColorEdit({ onQuickView, onQuickAdd }) {
  const [activeId, setActiveId] = useState(FABRIC_CAPSULES[0].id);
  const [showDetailView, setShowDetailView] = useState(false);

  const current = FABRIC_CAPSULES.find((f) => f.id === activeId) || FABRIC_CAPSULES[0];
  const looks = current.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section className="fabric-section" aria-labelledby="fabric-heading">
      <div className="container">
        <RevealBlock className="section-head section-head--row">
          <div>
            <h2 className="section-head__title" id="fabric-heading">
              Curated by fabric &amp; finish
            </h2>
            <p className="section-head__lede">
              Explore tactile textiles across our collection and switch between silhouettes or stitched detail crops.
            </p>
          </div>

          <div className="seg-toggle" role="group" aria-label="Switch fabric card framing">
            <button
              type="button"
              className={!showDetailView ? 'seg-toggle__btn is-active' : 'seg-toggle__btn'}
              aria-pressed={!showDetailView}
              onClick={() => setShowDetailView(false)}
            >
              Full Silhouette
            </button>
            <button
              type="button"
              className={showDetailView ? 'seg-toggle__btn is-active' : 'seg-toggle__btn'}
              aria-pressed={showDetailView}
              onClick={() => setShowDetailView(true)}
            >
              Fabric Detail
            </button>
          </div>
        </RevealBlock>

        <div className="fabric-pills" role="tablist" aria-label="Filter by fabric finish">
          {FABRIC_CAPSULES.map((capsule) => {
            const isSelected = capsule.id === activeId;
            return (
              <button
                key={capsule.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={isSelected ? 'fabric-pill is-active' : 'fabric-pill'}
                onClick={() => setActiveId(capsule.id)}
              >
                <span
                  className={`fabric-pill__dot fabric-pill__dot--${capsule.swatchKey}`}
                  aria-hidden="true"
                />
                <span>{capsule.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${current.id}-${showDetailView ? 'detail' : 'full'}`}
            initial={{ opacity: 0.35, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.35, y: -6 }}
            transition={{ duration: 0.18, ease: BOUTIQUE_EASE }}
          >
            <div className="occasion-panel__bar">
              <p className="occasion-panel__summary">
                <strong>{current.headline}</strong> {current.description}
              </p>
              <Link to="/shop" className="occasion-panel__link">
                <span>View all fabrics</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="product-grid product-grid--four">
              {looks.map((item, idx) => (
                <RevealRowItem key={item.id} index={idx} columns={4}>
                  <ProductCard
                    item={item}
                    quickSize="M"
                    showDetailView={showDetailView}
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
