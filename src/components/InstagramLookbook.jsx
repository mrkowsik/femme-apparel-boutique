import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/boutique.js';
import { PRODUCTS } from '../data/catalog.js';
import { RevealBlock, StaggerGrid, StaggerItem } from './MotionPrimitives.jsx';

const IG_FEED_ITEMS = [
  { id: 'Dg78REFj2PQ', shortTag: 'Crimson Gown' },
  { id: 'DhD4br8D2gH', shortTag: 'Matching Set' },
  { id: 'DeDI5DeDEBG', shortTag: 'Kimono Jumpsuit' },
  { id: 'Df5llIWE6cP', shortTag: 'Poplin Shirt' },
  { id: 'DgS9Q3jkv1A', shortTag: 'Midi Skirt' },
];

export function InstagramLookbook() {
  const looks = IG_FEED_ITEMS.map((entry) => {
    const prod = PRODUCTS.find((p) => p.id === entry.id);
    return prod ? { ...prod, shortTag: entry.shortTag } : null;
  }).filter(Boolean);

  return (
    <section className="ig-lookbook" aria-labelledby="ig-lookbook-heading">
      <div className="container">
        <RevealBlock className="ig-lookbook__header">
          <h2 className="ig-lookbook__title" id="ig-lookbook-heading">
            Real Looks, Real People
          </h2>

          <a
            href={BOUTIQUE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="ig-lookbook__meta"
          >
            <span className="ig-lookbook__icon-box" aria-hidden="true">
              <Instagram size={22} strokeWidth={1.75} />
            </span>
            <span className="ig-lookbook__meta-copy">
              <span className="ig-lookbook__handle">{BOUTIQUE_INFO.handle}</span>
              <span className="ig-lookbook__sub">Living Grace Bay style one look at a time.</span>
            </span>
          </a>
        </RevealBlock>

        <StaggerGrid className="ig-mosaic">
          {looks.map((item) => (
            <StaggerItem key={item.id} className="ig-tile">
              <Link to={`/product/${item.id}`} className="ig-tile__link" aria-label={item.title}>
                <div className="ig-tile__frame">
                  <img
                    className="ig-tile__img"
                    src={item.images?.[0] || item.src}
                    alt={item.alt}
                    width="1080"
                    height="1350"
                    decoding="async"
                  />
                  <span className="ig-tile__badge" aria-hidden="true">
                    <Instagram size={18} strokeWidth={1.75} />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
