import { Link } from 'react-router-dom';
import { BOUTIQUE_SCENES } from '../data/boutique.js';
import { CurtainImage, RevealBlock } from './MotionPrimitives.jsx';

export function PromoBand() {
  const storefront = BOUTIQUE_SCENES.storefront;

  return (
    <section className="promo-band" id="promos" aria-labelledby="promo-heading">
      <div className="container promo-band__grid">
        <RevealBlock className="promo-band__copy">
          <h2 className="section-head__title promo-band__title" id="promo-heading">
            Cash &amp; Carry &amp; Promos
          </h2>
          <p className="promo-band__lede">
            $20 racks at Salt Mills #32.
          </p>

          <dl className="promo-ledger">
            <div className="promo-ledger__row">
              <dt className="promo-ledger__dt">Clearance</dt>
              <dd className="promo-ledger__dd">$20</dd>
            </div>
            <div className="promo-ledger__row">
              <dt className="promo-ledger__dt">Anniversary</dt>
              <dd className="promo-ledger__dd">$20, $30, $40</dd>
            </div>
            <div className="promo-ledger__row">
              <dt className="promo-ledger__dt">Holiday</dt>
              <dd className="promo-ledger__dd">Save up to $65</dd>
            </div>
          </dl>

          <div className="promo-band__actions">
            <Link to="/sale" className="btn btn--quiet">
              Cash &amp; Carry
            </Link>
            <Link to="/collections/holiday-edit" className="promo-band__link">
              Holiday Edit
            </Link>
          </div>
        </RevealBlock>

        <CurtainImage>
          <figure className="scene-figure">
            <div className="scene-figure__frame">
              <img
                className="scene-figure__img"
                src={storefront.src}
                alt={storefront.alt}
                width="1080"
                height="1349"
                decoding="async"
              />
            </div>
            <figcaption className="scene-figure__caption promo-band__caption">
              {storefront.caption}
            </figcaption>
          </figure>
        </CurtainImage>
      </div>
    </section>
  );
}
