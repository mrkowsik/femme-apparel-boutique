import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, MessageCircle, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export function CartDrawer() {
  const {
    items,
    bagOpen,
    setBagOpen,
    updateQty,
    removeItem,
    clearBag,
    summary,
    buildWhatsAppUrl,
  } = useCart();

  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (bagOpen && !dialog.open) {
      dialog.showModal();
    } else if (!bagOpen && dialog.open) {
      dialog.close();
    }
  }, [bagOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      aria-labelledby="bag-heading"
      onClose={() => setBagOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setBagOpen(false);
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-panel__head">
          <h2 className="drawer-panel__title" id="bag-heading">
            Boutique bag ({summary.totalCount})
          </h2>
          <button
            type="button"
            className="modal-close"
            aria-label="Close shopping bag"
            onClick={() => setBagOpen(false)}
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-panel__body">
          {items.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__title">Your bag is empty.</p>
              <p className="empty-state__body">
                Add regular or plus size pieces from any collection to calculate holiday savings and prepare your Grace Bay inquiry.
              </p>
              <Link
                to="/shop"
                className="btn btn--quiet"
                onClick={() => setBagOpen(false)}
              >
                Shop all 70 looks
              </Link>
            </div>
          ) : (
            <>
              <div className="drawer-tier-banner" role="status">
                {summary.promoTierLabel}
              </div>

              <ul className="bag-list">
                {items.map((item) => (
                  <li className="bag-item" key={`${item.id}-${item.size}`}>
                    <Link to={`/product/${item.id}`} onClick={() => setBagOpen(false)}>
                      <img
                        className="bag-item__img"
                        src={item.src}
                        alt={item.alt}
                        width="120"
                        height="150"
                      />
                    </Link>
                    <div className="bag-item__info">
                      <div className="bag-item__head">
                        <Link
                          to={`/product/${item.id}`}
                          className="bag-item__title"
                          onClick={() => setBagOpen(false)}
                        >
                          {item.title}
                        </Link>
                        <span className="bag-item__line-price num">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                      <p className="bag-item__meta">
                        Size {item.size} · ${item.price.toFixed(2)} each
                      </p>
                      <div className="bag-item__controls">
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
                          aria-label={`Remove ${item.title} size ${item.size}`}
                          onClick={() => removeItem(item.id, item.size)}
                        >
                          <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-panel__foot">
            <dl className="drawer-totals">
              <div className="drawer-totals__row">
                <dt>Subtotal (est.)</dt>
                <dd className="num">${summary.subtotal.toFixed(2)}</dd>
              </div>
              {summary.promoDiscount > 0 && (
                <div className="drawer-totals__row drawer-totals__row--discount">
                  <dt>Holiday tier savings</dt>
                  <dd className="num">-${summary.promoDiscount.toFixed(2)}</dd>
                </div>
              )}
              <div className="drawer-totals__row drawer-totals__row--total">
                <dt>Estimated total</dt>
                <dd className="num">${summary.estimatedTotal.toFixed(2)} USD</dd>
              </div>
            </dl>

            <div className="drawer-foot-actions">
              <a
                className="btn"
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>Send bag on WhatsApp</span>
              </a>
              <div className="drawer-foot-pair">
                <Link
                  to="/cart"
                  className="btn btn--quiet"
                  onClick={() => setBagOpen(false)}
                >
                  <span>Full cart page</span>
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <button type="button" className="btn btn--quiet" onClick={clearBag}>
                  Clear bag
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
