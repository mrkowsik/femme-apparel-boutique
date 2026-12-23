import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, MessageCircle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { PRODUCTS } from '../data/catalog.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { RevealBlock, RevealRowItem } from '../components/MotionPrimitives.jsx';

const SIZES = ['S', 'M', 'L', 'XL', '1X', '2X', '3X'];

export function CartPage({ onQuickView }) {
  const {
    items,
    orderNote,
    setOrderNote,
    addItem,
    updateQty,
    updateSize,
    removeItem,
    clearBag,
    summary,
    buildWhatsAppUrl,
  } = useCart();

  const suggestions = PRODUCTS.filter(
    (p) => !items.some((i) => i.id === p.id)
  ).slice(0, 4);

  return (
    <div className="page-shell">
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Shopping Bag</span>
          </nav>

          <RevealBlock>
            <h1 className="page-banner__title">Your Boutique Bag ({summary.totalCount})</h1>
            <p className="page-banner__lede">
              Review sizes, calculate holiday savings, and send your inquiry.
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="cart-page-section">
        <div className="container">
          {items.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__title">Your Femme Apparel shopping bag is empty.</p>
              <p className="empty-state__body">
                Explore evening gowns, two-piece sets, jumpsuits, and $20 Cash &amp; Carry finds across all 70 looks.
              </p>
              <Link to="/shop" className="btn">
                Browse all 70 looks
              </Link>
            </div>
          ) : (
            <div className="cart-page-grid">
              <RevealBlock className="cart-items-col">
                <div className="cart-tier-alert" role="status">
                  {summary.promoTierLabel}
                </div>

                <ul className="cart-table-list">
                  {items.map((item) => (
                    <li className="cart-row" key={`${item.id}-${item.size}`}>
                      <Link to={`/product/${item.id}`} className="cart-row__media">
                        <img
                          src={item.src}
                          alt={item.alt}
                          width="220"
                          height="280"
                        />
                      </Link>

                      <div className="cart-row__details">
                        <p className="cart-row__cat">{item.category}</p>
                        <Link to={`/product/${item.id}`} className="cart-row__title">
                          {item.title}
                        </Link>
                        <p className="cart-row__unit num">
                          ${item.price.toFixed(2)} USD each
                          {item.isClearance ? ' · Cash & Carry' : ''}
                        </p>

                        <div className="cart-row__controls">
                          <label className="cart-size-select">
                            <span className="visually-hidden">Change size</span>
                            <select
                              className="select-input select-input--compact"
                              value={item.size}
                              onChange={(e) => updateSize(item.id, item.size, e.target.value)}
                            >
                              {SIZES.map((s) => (
                                <option key={s} value={s}>
                                  Size {s}
                                </option>
                              ))}
                            </select>
                          </label>

                          <div className="qty-stepper">
                            <button
                              type="button"
                              className="qty-stepper__btn"
                              aria-label={`Decrease quantity for ${item.title}`}
                              onClick={() => updateQty(item.id, item.size, item.qty - 1)}
                            >
                              <Minus size={16} strokeWidth={1.75} aria-hidden="true" />
                            </button>
                            <span className="qty-stepper__val num">{item.qty}</span>
                            <button
                              type="button"
                              className="qty-stepper__btn"
                              aria-label={`Increase quantity for ${item.title}`}
                              onClick={() => updateQty(item.id, item.size, item.qty + 1)}
                            >
                              <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            className="remove-btn"
                            aria-label={`Remove ${item.title}`}
                            onClick={() => removeItem(item.id, item.size)}
                          >
                            <Trash2 size={18} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="cart-row__subtotal num">
                        ${(item.price * item.qty).toFixed(2)}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="cart-actions-bar">
                  <Link to="/shop" className="btn btn--quiet">
                    <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>Continue shopping</span>
                  </Link>
                  <button type="button" className="btn btn--quiet" onClick={clearBag}>
                    Clear bag
                  </button>
                </div>
              </RevealBlock>

              <RevealBlock delay={0.08}>
                <aside className="cart-summary-panel" aria-label="Order summary">
                <h2 className="cart-summary-panel__title">Order Summary</h2>

                <label className="note-field">
                  <span className="note-field__label">Order note (optional)</span>
                  <textarea
                    className="note-field__textarea"
                    rows={3}
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Add alternate size request, styling question, or order details…"
                  />
                </label>

                <dl className="drawer-totals">
                  <div className="drawer-totals__row">
                    <dt>Subtotal (est.)</dt>
                    <dd className="num">${summary.subtotal.toFixed(2)}</dd>
                  </div>
                  {summary.promoDiscount > 0 && (
                    <div className="drawer-totals__row drawer-totals__row--discount">
                      <dt>Spend More, Save More</dt>
                      <dd className="num">-${summary.promoDiscount.toFixed(2)}</dd>
                    </div>
                  )}
                  <div className="drawer-totals__row drawer-totals__row--total">
                    <dt>Estimated total</dt>
                    <dd className="num">${summary.estimatedTotal.toFixed(2)} USD</dd>
                  </div>
                </dl>

                <a
                  className="btn cart-checkout-btn"
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>Confirm on WhatsApp</span>
                </a>

                <p className="cart-trust-note">
                  <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>No online payment charged here. Boutique staff confirm stock and exact total before payment.</span>
                </p>
              </aside>
              </RevealBlock>
            </div>
          )}
        </div>
      </section>

      <section className="related-section" aria-labelledby="cart-rec-heading">
        <div className="container">
          <RevealBlock>
            <h2 className="section-head__title" id="cart-rec-heading">
              Pair with your bag
            </h2>
          </RevealBlock>
          <div className="product-grid product-grid--four">
            {suggestions.map((item, idx) => (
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
        </div>
      </section>
    </div>
  );
}
