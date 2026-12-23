import { useEffect, useRef, useState } from 'react';
import { X, Plus, Minus, Trash2, MessageCircle } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/boutique.js';

export function BagDrawer({ isOpen, items, onClose, onUpdateQty, onRemoveItem, onClearBag }) {
  const dialogRef = useRef(null);
  const [pickupMode, setPickupMode] = useState('pickup');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      setStatusMessage('');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const buildWhatsAppLink = () => {
    const lines = items.map(
      (item, idx) => `${idx + 1}. ${item.title} (Size: ${item.size}, Qty: ${item.qty}, IG: ${item.id})`
    );
    const fulfillment =
      pickupMode === 'pickup'
        ? 'Salt Mills Plaza Unit #32 Pickup'
        : 'Providenciales Delivery Inquiry';
    const message = `Hi Femme Apparel Boutique! I would like to confirm availability and pricing for:\n${lines.join('\n')}\nFulfillment: ${fulfillment}`;
    return `https://wa.me/${BOUTIQUE_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
  };

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      aria-labelledby="bag-heading"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-panel__head">
          <h2 className="drawer-panel__title" id="bag-heading">
            Boutique bag ({totalCount})
          </h2>
          <button
            type="button"
            className="modal-close"
            aria-label="Close shopping bag"
            onClick={onClose}
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-panel__body">
          {items.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__title">Your bag is empty.</p>
              <p className="empty-state__body">
                Select looks from any of the seven collections to prepare a fitting or WhatsApp order inquiry.
              </p>
              <button type="button" className="btn btn--quiet" onClick={onClose}>
                Browse collections
              </button>
            </div>
          ) : (
            <>
              <ul className="bag-list">
                {items.map((item) => (
                  <li className="bag-item" key={`${item.id}-${item.size}`}>
                    <img
                      className="bag-item__img"
                      src={item.src}
                      alt={item.alt}
                      width="120"
                      height="150"
                    />
                    <div className="bag-item__info">
                      <p className="bag-item__title">{item.title}</p>
                      <p className="bag-item__meta">Size {item.size} inquiry</p>
                      <div className="bag-item__controls">
                        <div className="qty-stepper">
                          <button
                            type="button"
                            className="qty-stepper__btn"
                            aria-label={`Decrease quantity for ${item.title}`}
                            onClick={() => onUpdateQty(item.id, item.size, item.qty - 1)}
                          >
                            <Minus size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <span className="qty-stepper__val num">{item.qty}</span>
                          <button
                            type="button"
                            className="qty-stepper__btn"
                            aria-label={`Increase quantity for ${item.title}`}
                            onClick={() => onUpdateQty(item.id, item.size, item.qty + 1)}
                          >
                            <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          className="remove-btn"
                          aria-label={`Remove ${item.title} size ${item.size}`}
                          onClick={() => onRemoveItem(item.id, item.size)}
                        >
                          <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <fieldset className="fulfillment-box">
                <legend className="fulfillment-box__legend">Fulfillment preference</legend>
                <div className="seg-toggle" role="group" aria-label="Pickup or delivery">
                  <button
                    type="button"
                    className={pickupMode === 'pickup' ? 'seg-toggle__btn is-active' : 'seg-toggle__btn'}
                    aria-pressed={pickupMode === 'pickup'}
                    onClick={() => setPickupMode('pickup')}
                  >
                    Salt Mills #32 Pickup
                  </button>
                  <button
                    type="button"
                    className={pickupMode === 'delivery' ? 'seg-toggle__btn is-active' : 'seg-toggle__btn'}
                    aria-pressed={pickupMode === 'delivery'}
                    onClick={() => setPickupMode('delivery')}
                  >
                    TCI Delivery Inquiry
                  </button>
                </div>
              </fieldset>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-panel__foot">
            <p className="drawer-note" role="status" aria-live="polite">
              {statusMessage ||
                'Preview bag: no online charge is taken. Send your list on WhatsApp to confirm live stock and USD pricing.'}
            </p>
            <div className="drawer-foot-actions">
              <a
                className="btn"
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  setStatusMessage('Opening WhatsApp with your curated garment inquiry.')
                }
              >
                <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>Send bag on WhatsApp</span>
              </a>
              <button type="button" className="btn btn--quiet" onClick={onClearBag}>
                Clear bag
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
