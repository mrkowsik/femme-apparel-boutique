import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BOUTIQUE_INFO } from '../data/boutique.js';

const CartContext = createContext(null);
const STORAGE_KEY = 'femme-apparel-bag-v1';
const SAVED_STORAGE_KEY = 'femme-apparel-saved-v1';

function readInitialBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readInitialSaved() {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function calculateBagSummary(items) {
  let subtotal = 0;
  let eligibleSubtotal = 0;
  let totalCount = 0;

  for (const item of items) {
    const line = item.price * item.qty;
    subtotal += line;
    totalCount += item.qty;
    if (!item.isClearance) {
      eligibleSubtotal += line;
    }
  }

  let promoDiscount = 0;
  let promoTierLabel = 'No tier discount applied yet';
  if (eligibleSubtotal >= 350) {
    promoDiscount = 65;
    promoTierLabel = 'Holiday tier: $65 off ($350+ eligible looks)';
  } else if (eligibleSubtotal >= 250) {
    promoDiscount = 40;
    promoTierLabel = 'Holiday tier: $40 off ($250+ eligible looks)';
  } else if (eligibleSubtotal >= 150) {
    promoDiscount = 20;
    promoTierLabel = 'Holiday tier: $20 off ($150+ eligible looks)';
  } else if (eligibleSubtotal > 0) {
    const needed = 150 - eligibleSubtotal;
    promoTierLabel = `Add $${needed.toFixed(0)} in full-price looks for $20 off`;
  }

  const estimatedTotal = Math.max(0, subtotal - promoDiscount);
  return { subtotal, eligibleSubtotal, promoDiscount, promoTierLabel, estimatedTotal, totalCount };
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialBag);
  const [bagOpen, setBagOpen] = useState(false);
  const [savedIds, setSavedIds] = useState(readInitialSaved);
  const [savedOpen, setSavedOpen] = useState(false);
  const [orderNote, setOrderNote] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addItem = (product, size = 'M', qty = 1, openDrawer = true) => {
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.id === product.id && x.size === size);
      if (idx >= 0) {
        return prev.map((x, i) => (i === idx ? { ...x, qty: x.qty + qty } : x));
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          category: product.category,
          src: product.images?.[0] || product.src,
          alt: product.alt,
          price: product.price,
          compareAtPrice: product.compareAtPrice || null,
          isClearance: Boolean(product.isClearance),
          size,
          qty,
        },
      ];
    });
    if (openDrawer) setBagOpen(true);
  };

  const updateQty = (id, size, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((x) => !(x.id === id && x.size === size)));
      return;
    }
    setItems((prev) =>
      prev.map((x) => (x.id === id && x.size === size ? { ...x, qty: nextQty } : x))
    );
  };

  const updateSize = (id, oldSize, newSize) => {
    if (oldSize === newSize) return;
    setItems((prev) => {
      const target = prev.find((x) => x.id === id && x.size === oldSize);
      if (!target) return prev;
      const existingNew = prev.find((x) => x.id === id && x.size === newSize);
      if (existingNew) {
        return prev
          .filter((x) => !(x.id === id && x.size === oldSize))
          .map((x) =>
            x.id === id && x.size === newSize ? { ...x, qty: x.qty + target.qty } : x
          );
      }
      return prev.map((x) => (x.id === id && x.size === oldSize ? { ...x, size: newSize } : x));
    });
  };

  const removeItem = (id, size) => {
    setItems((prev) => prev.filter((x) => !(x.id === id && x.size === size)));
  };

  const clearBag = () => setItems([]);

  const summary = useMemo(() => calculateBagSummary(items), [items]);

  const buildWhatsAppUrl = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} | Size: ${item.size} | Qty: ${item.qty} | Est: $${(item.price * item.qty).toFixed(2)} (IG: ${item.id})`
    );
    const noteLine = orderNote.trim() ? `\nNotes: ${orderNote.trim()}` : '';
    const promoLine =
      summary.promoDiscount > 0
        ? `\nHoliday Tier Discount: -$${summary.promoDiscount.toFixed(2)}`
        : '';
    const text = `Hi Femme Apparel Boutique! I would like to confirm availability and final pricing for:\n${lines.join('\n')}${promoLine}\nEstimated Total: $${summary.estimatedTotal.toFixed(2)} USD${noteLine}`;
    return `https://wa.me/${BOUTIQUE_INFO.whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        bagOpen,
        setBagOpen,
        savedIds,
        savedOpen,
        setSavedOpen,
        toggleSaved,
        orderNote,
        setOrderNote,
        addItem,
        updateQty,
        updateSize,
        removeItem,
        clearBag,
        summary,
        buildWhatsAppUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
