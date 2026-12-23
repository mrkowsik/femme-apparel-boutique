import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye } from 'lucide-react';

export function ProductCard({ item, quickSize = 'M', showDetailView = false, onQuickView, onQuickAdd }) {
  const [hovered, setHovered] = useState(false);

  const detailIdx = item.imageLabels?.findIndex((label) => /detail/i.test(label));
  const detailImg =
    detailIdx != null && detailIdx >= 0 ? item.images?.[detailIdx] : item.images?.[1];
  const baseImg = item.images?.[0] || item.src;
  const primaryImg = showDetailView && detailImg ? detailImg : baseImg;
  const hoverImg = showDetailView ? baseImg : item.images?.[1] || baseImg;
  const shownImg = hovered && hoverImg !== primaryImg ? hoverImg : primaryImg;

  const fitLine = item.isClearance
    ? `Clearance · Was $${item.compareAtPrice}`
    : item.promoNote === '10 Days of FEMME pick'
      ? 'Holiday Edit'
      : 'Regular & Plus';

  return (
    <article
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        to={`/product/${item.id}`}
        className="product-card__media"
        aria-label={`View ${item.title}`}
      >
        <img
          className="product-card__img"
          src={shownImg}
          alt={item.alt}
          width="1080"
          height="1350"
          decoding="async"
        />
      </Link>

      <div className="product-card__body">
        <div className="product-card__top-row">
          <Link to={`/product/${item.id}`} className="product-card__title-link">
            <h3 className="product-card__title">{item.title}</h3>
          </Link>
          <span className="product-card__price num">${item.price}</span>
        </div>

        <p className="product-card__fit">{fitLine}</p>

        <div className="product-card__actions">
          <button
            type="button"
            className="card-btn card-btn--add"
            aria-label={`Add ${item.title} size ${quickSize} to bag`}
            onClick={() => onQuickAdd(item, quickSize)}
          >
            <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Add To Bag</span>
          </button>
          <button
            type="button"
            className="card-btn card-btn--icon"
            aria-label={`Quick view ${item.title}`}
            title="Quick view"
            onClick={() => onQuickView(item)}
          >
            <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
