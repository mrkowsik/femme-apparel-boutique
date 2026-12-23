import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, Plus, ArrowUpRight } from 'lucide-react';
import { SHOP_THE_LOOKS } from '../data/boutique.js';
import { PRODUCTS } from '../data/catalog.js';
import { BOUTIQUE_EASE, RevealBlock } from './MotionPrimitives.jsx';

export function ShopTheLook({ onQuickView, onQuickAdd }) {
  const [lookIndex, setLookIndex] = useState(0);
  const [activeSpot, setActiveSpot] = useState(0);
  const [sizesByProduct, setSizesByProduct] = useState({});

  const currentLook = SHOP_THE_LOOKS[lookIndex] || SHOP_THE_LOOKS[0];
  const entries = currentLook.hotspots
    .map((spot) => {
      const product = PRODUCTS.find((p) => p.id === spot.productId);
      return product ? { ...spot, product } : null;
    })
    .filter(Boolean);

  const handleSelectLook = (idx) => {
    setLookIndex(idx);
    setActiveSpot(0);
  };

  const getSize = (id) => sizesByProduct[id] || 'M';

  const setSize = (id, size) => {
    setSizesByProduct((prev) => ({ ...prev, [id]: size }));
  };

  return (
    <section className="stl-section" aria-labelledby="stl-heading">
      <div className="container">
        <RevealBlock className="section-head section-head--row">
          <div>
            <h2 className="section-head__title" id="stl-heading">
              Shop the complete look
            </h2>
            <p className="section-head__lede">
              Tap numbered markers on the styling portrait to inspect and build each outfit.
            </p>
          </div>

          <div className="stl-switcher" role="tablist" aria-label="Featured styling edits">
            {SHOP_THE_LOOKS.map((look, idx) => (
              <button
                key={look.id}
                type="button"
                role="tab"
                aria-selected={lookIndex === idx}
                className={lookIndex === idx ? 'tab-pill is-active' : 'tab-pill'}
                onClick={() => handleSelectLook(idx)}
              >
                {look.label}
              </button>
            ))}
          </div>
        </RevealBlock>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentLook.id}
            initial={{ opacity: 0.35, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.35, y: -6 }}
            transition={{ duration: 0.18, ease: BOUTIQUE_EASE }}
            className="stl-grid"
          >
            <div className="stl-stage">
              <div className="stl-frame">
                <img
                  className="stl-img"
                  src={currentLook.sceneSrc}
                  alt={currentLook.sceneAlt}
                  width="1080"
                  height="1350"
                  decoding="async"
                />

                {entries.map((entry, idx) => {
                  const isActive = activeSpot === idx;
                  return (
                    <button
                      key={`${currentLook.id}-pin-${entry.product.id}`}
                      type="button"
                      className={isActive ? 'stl-pin is-active' : 'stl-pin'}
                      style={{ left: `${entry.x}%`, top: `${entry.y}%` }}
                      aria-label={`Highlight piece ${entry.number}: ${entry.product.title}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveSpot(idx)}
                    >
                      <span className="num">{entry.number}</span>
                    </button>
                  );
                })}
              </div>
              <div className="stl-stage__caption">
                <strong>{currentLook.title}</strong>
                <span>{currentLook.subtitle}</span>
              </div>
            </div>

            <div className="stl-list" aria-label="Pieces in this look">
              {entries.map((entry, idx) => {
                const { product } = entry;
                const isActive = activeSpot === idx;
                const selectedSize = getSize(product.id);
                return (
                  <article
                    key={product.id}
                    className={isActive ? 'stl-row is-active' : 'stl-row'}
                    onMouseEnter={() => setActiveSpot(idx)}
                  >
                    <Link to={`/product/${product.id}`} className="stl-row__media">
                      <img
                        src={product.images?.[0] || product.src}
                        alt={product.alt}
                        width="200"
                        height="250"
                        decoding="async"
                      />
                      <span className="stl-row__badge num">{entry.number}</span>
                    </Link>

                    <div className="stl-row__info">
                      <div className="stl-row__top">
                        <div>
                          <p className="stl-row__note">{entry.note}</p>
                          <Link to={`/product/${product.id}`} className="stl-row__title">
                            {product.title}
                          </Link>
                        </div>
                        <span className="stl-row__price num">${product.price}</span>
                      </div>

                      <div className="stl-row__actions">
                        <label className="stl-size-picker">
                          <span className="visually-hidden">
                            Size for {product.title}
                          </span>
                          <select
                            className="select-input select-input--compact"
                            value={selectedSize}
                            onChange={(e) => setSize(product.id, e.target.value)}
                          >
                            {product.sizes.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </label>

                        <button
                          type="button"
                          className="card-btn card-btn--add stl-row__add"
                          onClick={() => onQuickAdd(product, selectedSize)}
                        >
                          <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                          <span>Add To Bag</span>
                        </button>

                        <button
                          type="button"
                          className="card-btn card-btn--icon"
                          aria-label={`Quick view ${product.title}`}
                          title="Quick view"
                          onClick={() => onQuickView(product)}
                        >
                          <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}

              <div className="stl-list__foot">
                <Link to="/shop" className="occasion-panel__link">
                  <span>Browse all 70 coordinated silhouettes</span>
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
