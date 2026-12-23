import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, MessageCircle, ExternalLink, Check, ArrowUpRight } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/boutique.js';
import { BOUTIQUE_EASE } from './MotionPrimitives.jsx';

export function QuickViewModal({ product, onClose, onAddToBag }) {
  const dialogRef = useRef(null);
  const [selectedSize, setSelectedSize] = useState('M');
  const [activeIndex, setActiveIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product) {
      setSelectedSize('M');
      setActiveIndex(0);
      setJustAdded(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  if (!product) {
    return <dialog ref={dialogRef} className="modal-dialog" aria-hidden="true" />;
  }

  const gallery = product.images && product.images.length ? product.images : [product.src];
  const labels = product.imageLabels || ['Full Look', 'Bodice Detail', 'Hem & Drape', 'Editorial View'];
  const activeSrc = gallery[activeIndex] || gallery[0];

  const whatsappText = encodeURIComponent(
    `Hi Femme Apparel Boutique! I would like to ask about size ${selectedSize} availability for: ${product.title} (Est. $${product.price.toFixed(2)} USD, IG ref: ${product.id}).`
  );

  const handleAdd = () => {
    onAddToBag(product, selectedSize, 1, false);
    setJustAdded(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="quick-view-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-sheet">
        <button
          type="button"
          className="modal-close"
          aria-label="Close garment details"
          onClick={onClose}
        >
          <X size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div className="modal-sheet__grid">
          <div className="modal-sheet__media">
            <div className="modal-thumbs" role="group" aria-label="Product gallery thumbnails">
              {gallery.slice(0, 4).map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  className={activeIndex === idx ? 'modal-thumb is-active' : 'modal-thumb'}
                  aria-label={`View ${labels[idx] || `angle ${idx + 1}`}`}
                  aria-pressed={activeIndex === idx}
                  onClick={() => setActiveIndex(idx)}
                >
                  <img src={src} alt="" width="160" height="213" />
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.img
                key={`${product.id}-${activeIndex}`}
                className="modal-sheet__img"
                src={activeSrc}
                alt={`${product.alt} (${labels[activeIndex] || 'View'})`}
                width="1080"
                height="1350"
                initial={{ opacity: 0.45, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.24, ease: BOUTIQUE_EASE }}
              />
            </AnimatePresence>
          </div>

          <div className="modal-sheet__body">
            <p className="modal-sheet__cat">{product.category}</p>
            <h2 className="modal-sheet__title" id="quick-view-title">
              {product.title}
            </h2>

            <div className="modal-price-row">
              <span className="modal-price num">${product.price.toFixed(2)} USD</span>
              {product.compareAtPrice && (
                <span className="modal-compare num">${product.compareAtPrice.toFixed(2)}</span>
              )}
              <span className="modal-promo-tag">{product.promoNote}</span>
            </div>

            <p className="modal-sheet__desc">{product.alt}.</p>

            <fieldset className="size-fieldset">
              <legend className="size-fieldset__legend">
                Select size (Regular S to XL, Plus 1X to 3X)
              </legend>
              <div className="size-grid">
                {product.sizes.map((size) => (
                  <label
                    key={size}
                    className={selectedSize === size ? 'size-chip is-selected' : 'size-chip'}
                  >
                    <input
                      className="size-chip__input"
                      type="radio"
                      name="quick-view-size"
                      value={size}
                      checked={selectedSize === size}
                      onChange={() => {
                        setSelectedSize(size);
                        setJustAdded(false);
                      }}
                    />
                    <span>{size}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="modal-sheet__actions">
              <button type="button" className="btn" onClick={handleAdd}>
                {justAdded ? (
                  <>
                    <Check size={18} strokeWidth={1.75} aria-hidden="true" />
                    <span>Added to bag</span>
                  </>
                ) : (
                  <span>Add to bag</span>
                )}
              </button>

              <a
                className="btn btn--quiet"
                href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>WhatsApp inquiry</span>
              </a>
            </div>

            <div className="modal-footer-links">
              <Link
                className="modal-full-link"
                to={`/product/${product.id}`}
                onClick={onClose}
              >
                <span>Open full product page</span>
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>

              <a
                className="modal-sheet__ig-link"
                href={product.postUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Original @femmeappareltci post</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
