import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog.js';
import { RevealBlock, StaggerGrid, StaggerItem } from './MotionPrimitives.jsx';

export function CategoryShowcase() {
  const departmentTiles = CATEGORIES.map((cat) => {
    const first = PRODUCTS.find((p) => p.categorySlug === cat.slug);
    return {
      slug: `/collections/${cat.slug}`,
      name: cat.shortName,
      countLabel: `${cat.count} looks`,
      cover: first?.images?.[0] || first?.src,
      alt: first?.alt || cat.name,
    };
  });

  return (
    <section className="category-showcase" id="collections" aria-labelledby="cat-showcase-heading">
      <div className="container">
        <RevealBlock className="section-head section-head--row">
          <div>
            <h2 className="section-head__title" id="cat-showcase-heading">
              Seven boutique collections
            </h2>
            <p className="section-head__lede">
              Ten silhouettes per department across regular and plus proportions.
            </p>
          </div>
          <Link to="/shop" className="btn btn--quiet">
            <span>Browse all 70 looks</span>
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </RevealBlock>

        <StaggerGrid className="cat-mosaic">
          {departmentTiles.map((tile) => (
            <StaggerItem key={tile.slug} className="cat-tile">
              <Link to={tile.slug} className="cat-tile__link">
                <div className="cat-tile__frame">
                  <img
                    className="cat-tile__img"
                    src={tile.cover}
                    alt={tile.alt}
                    width="1080"
                    height="1350"
                    decoding="async"
                  />
                </div>
                <div className="cat-tile__caption">
                  <span className="cat-tile__name">{tile.name}</span>
                  <span className="cat-tile__count num">{tile.countLabel}</span>
                </div>
              </Link>
            </StaggerItem>
          ))}

          <StaggerItem className="cat-tile">
            <Link to="/shop" className="cat-tile__index">
              <span className="cat-tile__index-num num">70</span>
              <span className="cat-tile__index-title">Full boutique index</span>
              <span className="cat-tile__index-sub">
                Sizes S to 3X · Save up to $65 on Holiday Edit
              </span>
              <span className="cat-tile__index-cta">
                <span>Explore shop</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </Link>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}
