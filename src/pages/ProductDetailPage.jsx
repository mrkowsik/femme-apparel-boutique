import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ExternalLink, Heart, MessageCircle, Minus, Plus, Ruler } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/boutique.js';
import { PRODUCTS } from '../data/catalog.js';
import { useCart } from '../context/CartContext.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { BOUTIQUE_EASE, RevealBlock, RevealRowItem } from '../components/MotionPrimitives.jsx';

export function ProductDetailPage({ onQuickView }) {
  const { id } = useParams();
  const { addItem, savedIds, toggleSaved } = useCart();

  const product = PRODUCTS.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [qty, setQty] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setSelectedSize('M');
    setQty(1);
    setAddedToast(false);
  }, [id]);

  if (!product) {
    return (
      <section className="page-banner">
        <div className="container">
          <h1 className="page-banner__title">Garment not found</h1>
          <p className="page-banner__lede">
            That piece may have sold out at Salt Mills Plaza #32.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="btn">
              Browse all 70 looks
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const gallery = product.images && product.images.length >= 4 ? product.images : [product.src];
  const labels = product.imageLabels || [
    'Full Silhouette',
    'Upper Detail',
    'Hem & Drape',
    'Lookbook Framing',
  ];

  const related = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 4);

  const whatsappText = encodeURIComponent(
    `Hi Femme Apparel Boutique! I would like to ask about ${product.title} (Size: ${selectedSize}, Qty: ${qty}, Est: $${product.price.toFixed(2)} USD, IG ref: ${product.id}).`
  );

  const handleAdd = () => {
    addItem(product, selectedSize, qty, true);
    setAddedToast(true);
  };

  return (
    <div className="page-shell">
      <section className="pdp-section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/collections/${product.categorySlug}`}>{product.category}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.title}</span>
          </nav>

          <div className="pdp-grid">
            <div className="pdp-gallery">
              <div className="pdp-thumbs" role="group" aria-label="Product gallery angles">
                {gallery.slice(0, 4).map((src, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    className={activeImage === idx ? 'pdp-thumb is-active' : 'pdp-thumb'}
                    aria-label={`Show ${labels[idx] || `angle ${idx + 1}`}`}
                    aria-pressed={activeImage === idx}
                    onClick={() => setActiveImage(idx)}
                  >
                    <img
                      src={src}
                      alt=""
                      width="200"
                      height="266"
                    />
                    <span className="pdp-thumb__cap">{labels[idx] || `View ${idx + 1}`}</span>
                  </button>
                ))}
              </div>

              <div className="pdp-stage">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${product.id}-${activeImage}`}
                    src={gallery[activeImage] || gallery[0]}
                    alt={`${product.alt}, ${labels[activeImage] || 'Boutique view'}`}
                    className="pdp-stage__img"
                    width="1080"
                    height="1350"
                    initial={{ opacity: 0.45, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.25, ease: BOUTIQUE_EASE }}
                  />
                </AnimatePresence>
                <span className="pdp-stage__label">
                  {activeImage + 1} / {gallery.length} · {labels[activeImage] || 'Full Look'}
                </span>
              </div>
            </div>

            <RevealBlock className="pdp-info">
              <Link to={`/collections/${product.categorySlug}`} className="pdp-info__cat">
                {product.category}
              </Link>
              <h1 className="pdp-info__title">{product.title}</h1>

              <div className="pdp-price-bar">
                <span className="pdp-price num">${product.price.toFixed(2)} USD</span>
                {product.compareAtPrice && (
                  <span className="pdp-compare num">${product.compareAtPrice.toFixed(2)}</span>
                )}
                <span className="pdp-promo-badge">
                  {product.isClearance ? 'Cash & Carry Rack' : product.promoNote}
                </span>
              </div>

              <p className="pdp-info__desc">{product.alt}.</p>

              <p className="pdp-info__estimate-note">
                {product.isClearance
                  ? 'Clearance rack tier price. Confirm remaining sizes at Salt Mills Plaza #32 or on WhatsApp.'
                  : 'Sample boutique USD price. Eligible for Spend More, Save More (up to $65 off in cart). Final stock confirmed via WhatsApp.'}
              </p>

              <fieldset className="size-fieldset">
                <div className="size-fieldset__head">
                  <legend className="size-fieldset__legend">
                    Select size: <strong>{selectedSize}</strong>
                  </legend>
                  <Link to="/size-guide" className="size-guide-link">
                    <Ruler size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>Regular &amp; Plus size guide</span>
                  </Link>
                </div>

                <div className="size-grid">
                  {product.sizes.map((size) => (
                    <label
                      key={size}
                      className={selectedSize === size ? 'size-chip is-selected' : 'size-chip'}
                    >
                      <input
                        className="size-chip__input"
                        type="radio"
                        name="pdp-size"
                        value={size}
                        checked={selectedSize === size}
                        onChange={() => {
                          setSelectedSize(size);
                          setAddedToast(false);
                        }}
                      />
                      <span>{size}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="pdp-purchase-row">
                <div className="qty-stepper qty-stepper--lg">
                  <button
                    type="button"
                    className="qty-stepper__btn"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    <Minus size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <span className="qty-stepper__val num">{qty}</span>
                  <button
                    type="button"
                    className="qty-stepper__btn"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                  >
                    <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>

                <button type="button" className="btn pdp-add-btn" onClick={handleAdd}>
                  {addedToast ? (
                    <>
                      <Check size={18} strokeWidth={1.75} aria-hidden="true" />
                      <span>Added to bag</span>
                    </>
                  ) : (
                    <span>Add to bag</span>
                  )}
                </button>
              </div>

              <div className="pdp-secondary-actions">
                <a
                  className="btn btn--quiet pdp-wa-btn"
                  href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>

                <button
                  type="button"
                  className={
                    savedIds.includes(product.id)
                      ? 'btn btn--quiet pdp-save-btn is-saved'
                      : 'btn btn--quiet pdp-save-btn'
                  }
                  aria-pressed={savedIds.includes(product.id)}
                  onClick={() => toggleSaved(product.id)}
                >
                  <Heart size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>{savedIds.includes(product.id) ? 'Saved' : 'Save look'}</span>
                </button>
              </div>

              <div className="pdp-accordions">
                <details className="pdp-acc" open>
                  <summary className="pdp-acc__sum">Fit, fabric, and boutique notes</summary>
                  <p className="pdp-acc__body">
                    Curated by Femme Apparel Boutique for regular (S to XL) and plus size (1X to 3X) silhouettes. For exact bust, waist, hip, or stretch guidance, message our Salt Mills stylists on WhatsApp with post reference {product.id}.
                  </p>
                </details>

                <details className="pdp-acc">
                  <summary className="pdp-acc__sum">Salt Mills Plaza #32 Pickup &amp; TCI Delivery</summary>
                  <p className="pdp-acc__body">
                    Free in-store pickup Monday to Saturday, 9:30 AM to 6:30 PM at Salt Mills Plaza Unit #32, Grace Bay. Providenciales courier drop-offs can be scheduled via WhatsApp.
                  </p>
                </details>

                <details className="pdp-acc">
                  <summary className="pdp-acc__sum">Source post on @femmeappareltci</summary>
                  <p className="pdp-acc__body">
                    <a
                      href={product.postUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pdp-ig-link"
                    >
                      <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>Inspect original Instagram post ({product.id})</span>
                    </a>
                  </p>
                </details>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="container">
          <RevealBlock className="section-head section-head--row">
            <div>
              <h2 className="section-head__title" id="related-heading">
                Related looks in {product.category}
              </h2>
            </div>
            <Link to={`/collections/${product.categorySlug}`} className="btn btn--quiet">
              View all 10
            </Link>
          </RevealBlock>

          <div className="product-grid product-grid--four">
            {related.map((item, idx) => (
              <RevealRowItem key={item.id} index={idx} columns={4}>
                <ProductCard
                  item={item}
                  quickSize={selectedSize}
                  onQuickView={onQuickView}
                  onQuickAdd={addItem}
                />
              </RevealRowItem>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
