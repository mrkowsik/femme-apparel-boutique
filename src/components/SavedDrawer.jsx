import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { PRODUCTS } from '../data/catalog.js';

export function SavedDrawer() {
  const { savedIds, savedOpen, setSavedOpen, toggleSaved, addItem } = useCart();
  const dialogRef = useRef(null);

  const savedProducts = savedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (savedOpen && !dialog.open) {
      dialog.showModal();
    } else if (!savedOpen && dialog.open) {
      dialog.close();
    }
  }, [savedOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      aria-labelledby="saved-heading"
      onClose={() => setSavedOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setSavedOpen(false);
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-panel__head">
          <h2 className="drawer-panel__title" id="saved-heading">
            Saved looks ({savedProducts.length})
          </h2>
          <button
            type="button"
            className="modal-close"
            aria-label="Close saved looks"
            onClick={() => setSavedOpen(false)}
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-panel__body">
          {savedProducts.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__title">No saved garments yet.</p>
              <p className="empty-state__body">
                Open any product page to save favorite evening gowns, sets, or tailoring pieces for quick access.
              </p>
              <Link
                to="/shop"
                className="btn btn--quiet"
                onClick={() => setSavedOpen(false)}
              >
                Explore all 70 looks
              </Link>
            </div>
          ) : (
            <ul className="bag-list">
              {savedProducts.map((item) => (
                <li className="bag-item" key={item.id}>
                  <Link to={`/product/${item.id}`} onClick={() => setSavedOpen(false)}>
                    <img
                      className="bag-item__img"
                      src={item.images?.[0] || item.src}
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
                        onClick={() => setSavedOpen(false)}
                      >
                        {item.title}
                      </Link>
                      <span className="bag-item__line-price num">${item.price.toFixed(2)}</span>
                    </div>
                    <p className="bag-item__meta">{item.category}</p>
                    <div className="bag-item__controls">
                      <button
                        type="button"
                        className="card-btn card-btn--add"
                        onClick={() => {
                          setSavedOpen(false);
                          addItem(item, 'M', 1, true);
                        }}
                      >
                        <Plus size={15} strokeWidth={1.75} aria-hidden="true" />
                        <span>Add To Bag</span>
                      </button>

                      <button
                        type="button"
                        className="remove-btn"
                        aria-label={`Remove ${item.title} from saved looks`}
                        onClick={() => toggleSaved(item.id)}
                      >
                        <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
